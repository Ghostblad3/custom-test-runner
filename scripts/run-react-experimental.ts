#!/usr/bin/env node
/*
 * Compares Vitest and custom-test-runner on each react-experimental-benchmarks app.
 * Both tools use each app's own vite.config.ts and compile-cache preload.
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
const RUNNERS = ['vitest', 'custom-test-runner'];
const SUMMARY = /^(\d+) passed, (\d+) failed, (\d+) skipped, (\d+) todo$/gm;
const COOLDOWN_MS = 20_000;

type TestCounts = { passed: number; failed: number; skipped: number; todo: number };
type RunnerName = (typeof RUNNERS)[number];
type RunResult = {
  name: string;
  runner: RunnerName;
  exitCode: number;
  signal: NodeJS.Signals | null;
  wallSeconds: number;
  counts: TestCounts | null;
  logFile: string;
};
type SummaryResult = Omit<RunResult, 'logFile'>;

function parseSamples(args: string[]): number {
  const index = args.indexOf('--samples');
  if (index === -1) {
    return 3;
  }
  const value = Number(args[index + 1]);
  if (!Number.isSafeInteger(value) || value < 1) {
    throw new Error('--samples must be a positive integer');
  }
  return value;
}

function parseProfileOnly(args: string[]): boolean {
  return args.includes('--cpu-profiles');
}

function shuffle<T>(items: readonly T[]): T[] {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function median(values: number[]): number {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
}

function cooldown() {
  console.log('  cooling down for 20s');
  return new Promise((resolvePromise) => setTimeout(resolvePromise, COOLDOWN_MS));
}

function formatDuration(seconds: number): string {
  if (seconds < 60) {
    return `${seconds.toFixed(1)}s`;
  }
  const minutes = Math.floor(seconds / 60);
  return `${minutes}m ${(seconds - minutes * 60).toFixed(1)}s`;
}

/** Runs one app with one runner to completion and returns its counts and wall time. */
function runApp(name: string, runner: RunnerName, runDir: string, sample: number): Promise<RunResult> {
  const appRoot = join(benchmarksRoot, name);
  const logFile = join(runDir, `${name}-${runner}-sample-${sample}.log`);
  const reportFile = join(runDir, `${name}-${runner}-sample-${sample}.json`);
  const log = createWriteStream(logFile);
  const started = performance.now();
  const vitest = runner === 'vitest';
  const cpuProfile = runner === 'custom-test-runner' && runDir.endsWith('cpu-profiles');
  const args = vitest
    ? [join(appRoot, 'node_modules/vitest/vitest.mjs'), 'run', '--reporter=json', `--outputFile=${reportFile}`]
    : [runnerCli, 'run', '--root', '.', '--vitest-alias'];

  return new Promise((resolvePromise, reject) => {
    // Same preload as the app's own "test" script, so the runner gets the compiled-JS cache too.
    const env = {
      ...process.env,
      NODE_OPTIONS: `${process.env.NODE_OPTIONS ?? ''} --import ./scripts/compile-cache.mjs`.trim(),
    };
    const child = spawn(
      process.execPath,
      [
        ...(cpuProfile ? ['--cpu-prof', `--cpu-prof-name=${name}.cpuprofile`, `--cpu-prof-dir=${runDir}`] : []),
        ...args,
      ],
      { cwd: appRoot, env, stdio: ['ignore', 'pipe', 'pipe'] },
    );
    child.stdout.on('data', (chunk) => log.write(chunk));
    child.stderr.on('data', (chunk) => log.write(chunk));
    child.on('error', reject);
    child.on('close', (code, signal) => {
      const wallSeconds = (performance.now() - started) / 1000;
      log.end(() => {
        const text = readFileSync(logFile, 'utf8');
        let counts = null;
        if (vitest && existsSync(reportFile)) {
          const report = JSON.parse(readFileSync(reportFile, 'utf8'));
          counts = {
            passed: report.numPassedTests,
            failed: report.numFailedTests,
            skipped: report.numPendingTests,
            todo: report.numTodoTests,
          };
        } else {
          const match = [...text.matchAll(SUMMARY)].at(-1);
          if (match) {
            counts = { passed: +match[1], failed: +match[2], skipped: +match[3], todo: +match[4] };
          }
        }
        resolvePromise({ name, runner, exitCode: code ?? 1, signal, wallSeconds, counts, logFile });
      });
    });
  });
}

function printTable(results: SummaryResult[]): void {
  const header = ['app', 'runner', 'passed', 'failed', 'skipped', 'todo', 'wall', 'exit'];
  const rows = results.map((r) => [
    r.name,
    r.runner,
    r.counts ? String(r.counts.passed) : '-',
    r.counts ? String(r.counts.failed) : '-',
    r.counts ? String(r.counts.skipped) : '-',
    r.counts ? String(r.counts.todo) : '-',
    formatDuration(r.wallSeconds),
    String(r.exitCode) + (r.signal ? ` (${r.signal})` : ''),
  ]);
  const widths = header.map((h, i) => Math.max(h.length, ...rows.map((row) => row[i].length)));
  const fmt = (row: string[]) =>
    row
      .map((cell, i) => cell.padEnd(widths[i]))
      .join('  ')
      .trimEnd();
  console.log('\n' + fmt(header));
  console.log(widths.map((w) => '-'.repeat(w)).join('  '));
  for (const row of rows) {
    console.log(fmt(row));
  }
}

async function main() {
  const cliArgs = process.argv.slice(2);
  const profileOnly = parseProfileOnly(cliArgs);
  const samples = profileOnly ? 1 : parseSamples(cliArgs);
  if (!existsSync(runnerCli)) {
    throw new Error(`Runner not built: ${runnerCli} is missing. Run "pnpm build" first.`);
  }
  for (const name of APPS) {
    const appRoot = join(benchmarksRoot, name);
    if (!existsSync(join(appRoot, 'vite.config.ts'))) {
      throw new Error(`${name} not found at ${appRoot}`);
    }
    if (!existsSync(join(appRoot, 'node_modules/vitest/vitest.mjs'))) {
      throw new Error(`Vitest is not installed for ${name}; install the app's locked dependencies first.`);
    }
  }

  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const runDir = join(tmpdir(), 'custom-test-runner-react-experimental', profileOnly ? 'cpu-profiles' : stamp);
  mkdirSync(runDir, { recursive: true });

  const results: RunResult[] = [];
  const schedule = profileOnly
    ? APPS.map((name) => ({ name, runner: 'custom-test-runner' as const }))
    : Array.from({ length: samples }, () =>
        shuffle(APPS.flatMap((name) => RUNNERS.map((runner) => ({ name, runner })))),
      ).flat();
  if (profileOnly) {
    console.log('Creating CPU profiles with custom-test-runner only.');
  }
  console.log(`Running ${samples} samples per app and runner in shuffled order with a 20s cooldown between runs.`);
  for (let i = 0; i < schedule.length; i++) {
    const { name, runner } = schedule[i]!;
    const sample = Math.floor(i / (APPS.length * RUNNERS.length)) + 1;
    console.log(`\n== sample ${sample}/${samples}: ${name} with ${runner} ==`);
    const result = await runApp(name, runner, runDir, sample);
    results.push(result);
    const tests = result.counts
      ? `${result.counts.passed} passed, ${result.counts.failed} failed, ${result.counts.skipped} skipped, ${result.counts.todo} todo`
      : 'no summary line (run did not finish)';
    console.log(
      `[${name}/${runner}] ${formatDuration(result.wallSeconds)} · ${tests} · exit ${result.exitCode}${result.signal ? ` (${result.signal})` : ''}`,
    );
    console.log(`  log: ${result.logFile}`);
    if (i < schedule.length - 1) {
      await cooldown();
    }
  }

  const summaries: SummaryResult[] = APPS.flatMap((name) =>
    RUNNERS.map((runner) => {
      const appResults = results.filter((result) => result.name === name && result.runner === runner);
      return {
        name,
        runner,
        counts: appResults.at(-1)?.counts ?? null,
        exitCode: appResults.every((result) => result.exitCode === 0) ? 0 : 1,
        wallSeconds: median(appResults.map((result) => result.wallSeconds)),
        signal: appResults.find((result) => result.signal)?.signal ?? null,
      };
    }),
  );
  console.log('\nMedian wall time by app and runner:');
  printTable(summaries);
  console.log(`\nRun order: ${schedule.map(({ name, runner }) => `${name}/${runner}`).join(' → ')}`);
  console.log(`Individual logs: ${runDir}`);
  process.exitCode = results.every((r) => r.exitCode === 0 && r.counts) ? 0 : 1;
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
