#!/usr/bin/env node
/*
 * Runs each react-experimental-benchmarks app through custom-test-runner in worker-thread mode.
 * Each app's own vite.config.ts is used unchanged (test.isolate: false, test.pool: 'threads'),
 * so the runner's worker_threads pool is what executes the tests. No resource capture.
 *   Each app's scripts/compile-cache.mjs is preloaded with --import, as in the app's own npm "test" script.
 */
import { spawn } from 'node:child_process';
import { createWriteStream, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const runnerCli = join(repoRoot, 'dist', 'cli.js');
const benchmarksRoot = resolve(process.env.REACT_EXPERIMENTAL_DIR ?? join(repoRoot, 'react-experimental-benchmarks'));
const APPS = ['react-app', 'react-app-global-mui-mocks', 'react-app-heavy-barrelled'];
const SUMMARY = /^(\d+) passed, (\d+) failed, (\d+) skipped, (\d+) todo$/gm;

function formatDuration(seconds) {
  if (seconds < 60) return `${seconds.toFixed(1)}s`;
  const minutes = Math.floor(seconds / 60);
  return `${minutes}m ${(seconds - minutes * 60).toFixed(1)}s`;
}

/** Runs one app to completion (no timeout) and returns its counts and wall time. */
function runApp(name, runDir) {
  const appRoot = join(benchmarksRoot, name);
  const logFile = join(runDir, `${name}.log`);
  const log = createWriteStream(logFile);
  const started = performance.now();
  const args = [runnerCli, 'run', '--root', '.', '--vitest-alias'];

  return new Promise((resolvePromise, reject) => {
    // Same preload as the app's own "test" script, so the runner gets the compiled-JS cache too.
    const env = {
      ...process.env,
      NODE_OPTIONS: `${process.env.NODE_OPTIONS ?? ''} --import ./scripts/compile-cache.mjs`.trim(),
    };
    const child = spawn(process.execPath, args, { cwd: appRoot, env, stdio: ['ignore', 'pipe', 'pipe'] });
    child.stdout.on('data', (chunk) => log.write(chunk));
    child.stderr.on('data', (chunk) => log.write(chunk));
    child.on('error', reject);
    child.on('close', (code, signal) => {
      const wallSeconds = (performance.now() - started) / 1000;
      log.end(() => {
        const text = readFileSync(logFile, 'utf8');
        const match = [...text.matchAll(SUMMARY)].at(-1);
        const counts = match ? { passed: +match[1], failed: +match[2], skipped: +match[3], todo: +match[4] } : null;
        resolvePromise({ name, exitCode: code ?? 1, signal, wallSeconds, counts, logFile });
      });
    });
  });
}

function printTable(results) {
  const header = ['app', 'passed', 'failed', 'skipped', 'todo', 'wall', 'exit'];
  const rows = results.map((r) => [
    r.name,
    r.counts ? String(r.counts.passed) : '-',
    r.counts ? String(r.counts.failed) : '-',
    r.counts ? String(r.counts.skipped) : '-',
    r.counts ? String(r.counts.todo) : '-',
    formatDuration(r.wallSeconds),
    String(r.exitCode) + (r.signal ? ` (${r.signal})` : ''),
  ]);
  const widths = header.map((h, i) => Math.max(h.length, ...rows.map((row) => row[i].length)));
  const fmt = (row) =>
    row
      .map((cell, i) => cell.padEnd(widths[i]))
      .join('  ')
      .trimEnd();
  console.log('\n' + fmt(header));
  console.log(widths.map((w) => '-'.repeat(w)).join('  '));
  for (const row of rows) console.log(fmt(row));
}

async function main() {
  if (!existsSync(runnerCli)) throw new Error(`Runner not built: ${runnerCli} is missing. Run "pnpm build" first.`);
  for (const name of APPS) {
    const appRoot = join(benchmarksRoot, name);
    if (!existsSync(join(appRoot, 'vite.config.ts'))) throw new Error(`${name} not found at ${appRoot}`);
  }

  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const runDir = join(tmpdir(), 'custom-test-runner-react-experimental', stamp);
  mkdirSync(runDir, { recursive: true });

  const results = [];
  for (const name of APPS) {
    console.log(`\n== running ${name} (workers, isolate: false) in ${join(benchmarksRoot, name)} ==`);
    const result = await runApp(name, runDir);
    results.push(result);
    const tests = result.counts
      ? `${result.counts.passed} passed, ${result.counts.failed} failed, ${result.counts.skipped} skipped, ${result.counts.todo} todo`
      : 'no summary line (run did not finish)';
    console.log(
      `[${name}] ${formatDuration(result.wallSeconds)} · ${tests} · exit ${result.exitCode}${result.signal ? ` (${result.signal})` : ''}`,
    );
    console.log(`  log: ${result.logFile}`);
  }

  printTable(results);
  process.exitCode = results.every((r) => r.exitCode === 0 && r.counts) ? 0 : 1;
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
