#!/usr/bin/env node
/*
 * Runs the vitestexperiment experiment's optimized Vitest suite (t:v:o, vitest.optimized.config.ts)
 * through custom-test-runner, so its timing can be compared with the plain Vitest run.
 *   --workers            isolate: false, shared worker pool
 *   --vm                 isolate: false, vm: true, vmNative: true
 *   --both               workers first, then vm (sequential)
 *   --resourcesCapture   also record wall time, peak RSS and CPU time (GNU time)
 *   --noHistory          set historySchedule: false (default: true)
 *   [file-filter...]     optional test file filters passed to the runner
 */
import { spawn } from 'node:child_process';
import { createWriteStream, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const runnerCli = join(repoRoot, 'dist', 'cli.js');
const experimentRoot = resolve(
  process.env.VITESTEXPERIMENT_DIR ?? join(repoRoot, '..', 'experiments', 'vitestexperiment'),
);
const baseConfigFile = join(experimentRoot, 'vitest.optimized.config.ts');
const GNU_TIME = '/usr/bin/time';
const SUMMARY = /^(\d+) passed, (\d+) failed, (\d+) skipped, (\d+) todo$/gm;

const MODES = {
  workers: {
    title: 'workers (isolate: false, historySchedule: true)',
    test: { isolate: false, vm: false, historySchedule: true },
  },
  vm: {
    title: 'vm (isolate: false, vm: true, vmNative: true, historySchedule: true)',
    test: { isolate: false, vm: true, vmNative: true, historySchedule: true },
  },
};
type Mode = keyof typeof MODES;
type TestCounts = { passed: number; failed: number; skipped: number; todo: number };
type Options = { modes: Mode[]; resourcesCapture: boolean; noHistory: boolean; help: boolean; filters: string[] };
type Resources = { elapsed: number; user: number; sys: number; peakRssMb: number };
type RunResult = {
  name: Mode;
  exitCode: number;
  signal: NodeJS.Signals | null;
  wallSeconds: number;
  counts: TestCounts | null;
  resources: Resources | null;
  logFile: string;
};
type SummaryResult = Omit<RunResult, 'logFile'>;

const USAGE = `Usage: pnpm bench:vitestexperiment (--workers | --vm | --both) [--resourcesCapture] [--noHistory] [file-filter...]

  --workers            run the optimized Vitest suite with isolate: false on the worker pool
  --vm                 run it with isolate: false and the VM (vm: true, vmNative: true)
  --both               run --workers first, then --vm after it finishes
  --resourcesCapture   also report peak RSS and CPU time (needs GNU time at ${GNU_TIME})
  --noHistory          disable history-based scheduling (historySchedule: false)
  file-filter...       optional test file filters forwarded to the runner
  VITESTEXPERIMENT_DIR=<dir> override the experiment path (default: ../experiments/vitestexperiment)`;

function parseArgs(argv: string[]): Options {
  const selected = new Set<Mode>();
  const opts: Options = { modes: [], resourcesCapture: false, noHistory: false, help: false, filters: [] };

  for (const arg of argv) {
    if (arg === '--') {
      continue;
    } else if (arg === '--workers') {
      selected.add('workers');
    } else if (arg === '--vm') {
      selected.add('vm');
    } else if (arg === '--both') {
      selected.add('workers');
      selected.add('vm');
    } else if (arg === '--resourcesCapture') {
      opts.resourcesCapture = true;
    } else if (arg === '--noHistory') {
      opts.noHistory = true;
    } else if (arg === '--help' || arg === '-h') {
      opts.help = true;
    } else if (arg.startsWith('-')) {
      throw new Error(`Unknown option: ${arg}`);
    } else {
      opts.filters.push(arg);
    }
  }

  // Keep the order workers → vm regardless of flag order.
  opts.modes = (Object.keys(MODES) as Mode[]).filter((name) => selected.has(name));
  return opts;
}

/** Writes a wrapper config that reuses the optimized config and overrides only the isolation settings. */
function writeConfig(dir: string, name: Mode, historySchedule = true): string {
  const file = join(dir, `${name}.config.mts`);
  const overrides = JSON.stringify({ ...MODES[name].test, historySchedule });
  writeFileSync(
    file,
    [
      `import config from ${JSON.stringify(baseConfigFile)}`,
      `const base = typeof config === 'function' ? await config({ command: 'serve', mode: 'test' }) : config`,
      `export default { ...base, test: { ...base.test, ...${overrides} } }`,
      '',
    ].join('\n'),
  );
  return file;
}

function parseTime(text: string): Resources {
  // GNU time prints "Command exited with non-zero status N" before the numbers when the run fails.
  const line = text.trim().split('\n').pop();
  const [elapsed, user, sys, maxKb] = (line ?? '').trim().split(/\s+/).map(Number);
  return { elapsed, user, sys, peakRssMb: maxKb / 1024 };
}

/** Runs one mode to completion (no timeout) and returns its counts, wall time and optional resources. */
function runMode(name: Mode, configFile: string, runDir: string, opts: Options): Promise<RunResult> {
  const logFile = join(runDir, `${name}.log`);
  const timeFile = join(runDir, `${name}.time`);
  const useTime = opts.resourcesCapture && existsSync(GNU_TIME);
  // NODE_FLAGS="--max-semi-space-size=64 ..." passes node/V8 flags (process-wide, so they reach the worker threads too).
  const nodeFlags = (process.env.NODE_FLAGS ?? '').split(/\s+/).filter(Boolean);
  const runnerArgs = [
    ...nodeFlags,
    runnerCli,
    'run',
    '--root',
    '.',
    '--config',
    configFile,
    '--vitest-alias',
    ...opts.filters,
  ];
  const [cmd, args] = useTime
    ? [GNU_TIME, ['-o', timeFile, '-f', '%e %U %S %M', process.execPath, ...runnerArgs]]
    : [process.execPath, runnerArgs];

  const log = createWriteStream(logFile);
  const started = performance.now();

  return new Promise((resolvePromise, reject) => {
    const child = spawn(cmd, args, { cwd: experimentRoot, stdio: ['ignore', 'pipe', 'pipe'] });
    child.stdout.on('data', (chunk) => log.write(chunk));
    child.stderr.on('data', (chunk) => log.write(chunk));
    child.on('error', reject);
    child.on('close', (code, signal) => {
      const wallSeconds = (performance.now() - started) / 1000;
      log.end(() => {
        const text = readFileSync(logFile, 'utf8');
        const match = [...text.matchAll(SUMMARY)].at(-1);
        const counts = match ? { passed: +match[1], failed: +match[2], skipped: +match[3], todo: +match[4] } : null;
        const resources = useTime && existsSync(timeFile) ? parseTime(readFileSync(timeFile, 'utf8')) : null;
        resolvePromise({ name, exitCode: code ?? 1, signal, wallSeconds, counts, resources, logFile });
      });
    });
  });
}

function formatDuration(seconds: number): string {
  if (seconds < 60) {
    return `${seconds.toFixed(1)}s`;
  }
  const minutes = Math.floor(seconds / 60);
  return `${minutes}m ${(seconds - minutes * 60).toFixed(1)}s`;
}

function describeRun(result: RunResult): string {
  const { counts, resources } = result;
  const tests = counts
    ? `${counts.passed} passed, ${counts.failed} failed, ${counts.skipped} skipped, ${counts.todo} todo`
    : 'no summary line (run did not finish)';
  const lines = [
    `[${result.name}] ${formatDuration(result.wallSeconds)} · ${tests} · exit ${result.exitCode}${result.signal ? ` (${result.signal})` : ''}`,
  ];
  if (resources) {
    lines.push(
      `  peak RSS ${(resources.peakRssMb / 1024).toFixed(2)} GB · cpu user ${resources.user.toFixed(1)}s sys ${resources.sys.toFixed(1)}s`,
    );
  }
  lines.push(`  log: ${result.logFile}`);
  return lines.join('\n');
}

function printTable(results: SummaryResult[], resourcesCapture: boolean): void {
  const header = ['mode', 'passed', 'failed', 'skipped', 'todo', 'wall', 'exit'];
  if (resourcesCapture) {
    header.push('peak RSS', 'cpu user', 'cpu sys');
  }
  const rows = results.map((r) => {
    const row = [
      r.name,
      r.counts ? String(r.counts.passed) : '-',
      r.counts ? String(r.counts.failed) : '-',
      r.counts ? String(r.counts.skipped) : '-',
      r.counts ? String(r.counts.todo) : '-',
      formatDuration(r.wallSeconds),
      String(r.exitCode),
    ];
    if (resourcesCapture) {
      row.push(
        r.resources ? `${(r.resources.peakRssMb / 1024).toFixed(2)} GB` : '-',
        r.resources ? `${r.resources.user.toFixed(1)}s` : '-',
        r.resources ? `${r.resources.sys.toFixed(1)}s` : '-',
      );
    }
    return row;
  });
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
  const opts = parseArgs(process.argv.slice(2));

  if (opts.help) {
    console.log(USAGE);
    return;
  }
  if (!opts.modes.length) {
    console.error(USAGE);
    process.exitCode = 2;
    return;
  }
  if (!existsSync(runnerCli)) {
    throw new Error(`Runner not built: ${runnerCli} is missing. Run "pnpm build" first.`);
  }
  if (!existsSync(baseConfigFile)) {
    throw new Error(`vitestexperiment config not found at ${baseConfigFile}. Set VITESTEXPERIMENT_DIR to its path.`);
  }
  if (opts.resourcesCapture && !existsSync(GNU_TIME)) {
    console.warn(`warning: ${GNU_TIME} not found, --resourcesCapture will only report wall time and pass counts`);
  }

  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const runDir = join(tmpdir(), 'custom-test-runner-vitestexperiment', stamp);
  mkdirSync(runDir, { recursive: true });
  const configDir = mkdtempSync(join(tmpdir(), 'ctr-vitestexperiment-config-'));

  try {
    const results: RunResult[] = [];
    for (const name of opts.modes) {
      const configFile = writeConfig(configDir, name, !opts.noHistory);
      const title = opts.noHistory
        ? MODES[name].title.replace('historySchedule: true', 'historySchedule: false')
        : MODES[name].title;
      console.log(`\n== running ${title} in ${experimentRoot} ==`);
      const result = await runMode(name, configFile, runDir, opts);
      results.push(result);
      console.log(describeRun(result));
    }

    if (results.length > 1) {
      printTable(results, opts.resourcesCapture);
    }
    process.exitCode = results.every((r) => r.exitCode === 0 && r.counts) ? 0 : 1;
  } finally {
    rmSync(configDir, { recursive: true, force: true });
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
