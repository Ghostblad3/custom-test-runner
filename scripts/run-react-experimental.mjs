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
const COOLDOWN_MS = 20_000;

function parseSamples(args) {
  const index = args.indexOf('--samples');
  if (index === -1) return 3;
  const value = Number(args[index + 1]);
  if (!Number.isSafeInteger(value) || value < 1) throw new Error('--samples must be a positive integer');
  return value;
}

function shuffle(items) {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
}

function cooldown() {
  console.log('  cooling down for 20s');
  return new Promise((resolvePromise) => setTimeout(resolvePromise, COOLDOWN_MS));
}

function formatDuration(seconds) {
  if (seconds < 60) return `${seconds.toFixed(1)}s`;
  const minutes = Math.floor(seconds / 60);
  return `${minutes}m ${(seconds - minutes * 60).toFixed(1)}s`;
}

/** Runs one app to completion (no timeout) and returns its counts and wall time. */
function runApp(name, runDir, sample) {
  const appRoot = join(benchmarksRoot, name);
  const logFile = join(runDir, `${name}-sample-${sample}.log`);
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
  const samples = parseSamples(process.argv.slice(2));
  if (!existsSync(runnerCli)) throw new Error(`Runner not built: ${runnerCli} is missing. Run "pnpm build" first.`);
  for (const name of APPS) {
    const appRoot = join(benchmarksRoot, name);
    if (!existsSync(join(appRoot, 'vite.config.ts'))) throw new Error(`${name} not found at ${appRoot}`);
  }

  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const runDir = join(tmpdir(), 'custom-test-runner-react-experimental', stamp);
  mkdirSync(runDir, { recursive: true });

  const results = [];
  const schedule = Array.from({ length: samples }, () => shuffle(APPS)).flat();
  console.log(`Running ${samples} samples per app in shuffled order with a 20s cooldown between runs.`);
  for (let i = 0; i < schedule.length; i++) {
    const name = schedule[i];
    const sample = Math.floor(i / APPS.length) + 1;
    console.log(`\n== sample ${sample}/${samples}: ${name} (workers, isolate: false) ==`);
    const result = await runApp(name, runDir, sample);
    results.push(result);
    const tests = result.counts
      ? `${result.counts.passed} passed, ${result.counts.failed} failed, ${result.counts.skipped} skipped, ${result.counts.todo} todo`
      : 'no summary line (run did not finish)';
    console.log(
      `[${name}] ${formatDuration(result.wallSeconds)} · ${tests} · exit ${result.exitCode}${result.signal ? ` (${result.signal})` : ''}`,
    );
    console.log(`  log: ${result.logFile}`);
    if (i < schedule.length - 1) await cooldown();
  }

  const summaries = APPS.map((name) => {
    const appResults = results.filter((result) => result.name === name);
    return {
      name,
      counts: appResults.at(-1)?.counts,
      exitCode: appResults.every((result) => result.exitCode === 0) ? 0 : 1,
      wallSeconds: median(appResults.map((result) => result.wallSeconds)),
      signal: appResults.find((result) => result.signal)?.signal,
    };
  });
  console.log('\nMedian wall time by app:');
  printTable(summaries);
  console.log(`\nRun order: ${schedule.join(' → ')}`);
  console.log(`Individual logs: ${runDir}`);
  process.exitCode = results.every((r) => r.exitCode === 0 && r.counts) ? 0 : 1;
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
