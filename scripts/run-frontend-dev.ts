#!/usr/bin/env node
/* Runs ../frontend-dev with workers and isolation disabled. */
import { spawn } from 'node:child_process';
import { createWriteStream, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const runnerCli = join(repoRoot, 'dist', 'cli.js');
const frontendRoot = resolve(process.env.FRONTEND_DEV ?? join(repoRoot, '..', 'frontend-dev'));
const SUMMARY = /^(\d+) passed, (\d+) failed, (\d+) skipped, (\d+) todo$/gm;

type TestCounts = { passed: number; failed: number; skipped: number; todo: number };
type RunResult = {
  name: string;
  exitCode: number;
  signal: NodeJS.Signals | null;
  wallSeconds: number;
  counts: TestCounts | null;
  logFile: string;
};

/** Writes a wrapper config that reuses frontend-dev's vite.config and overrides only the isolation settings. */
function writeConfig(dir: string): string {
  const file = join(dir, 'workers.config.mts');
  const overrides = JSON.stringify({ isolate: false, vm: false });
  writeFileSync(
    file,
    [
      `import config from ${JSON.stringify(join(frontendRoot, 'vite.config.ts'))}`,
      `const base = typeof config === 'function' ? await config({ command: 'serve', mode: 'test' }) : config`,
      `export default { ...base, test: { ...base.test, ...${overrides} } }`,
      '',
    ].join('\n'),
  );
  return file;
}

/** Runs one mode to completion (no timeout) and returns its counts, wall time and optional resources. */
function runMode(name: string, configFile: string, runDir: string): Promise<RunResult> {
  const logFile = join(runDir, `${name}.log`);
  // NODE_FLAGS="--max-semi-space-size=64 ..." passes node/V8 flags (process-wide, so they reach the worker threads too).
  const nodeFlags = (process.env.NODE_FLAGS ?? '').split(/\s+/).filter(Boolean);
  const runnerArgs = [...nodeFlags, runnerCli, 'run', '--root', '.', '--config', configFile, '--vitest-alias'];

  const log = createWriteStream(logFile);
  const started = performance.now();

  return new Promise((resolvePromise, reject) => {
    const child = spawn(process.execPath, runnerArgs, { cwd: frontendRoot, stdio: ['ignore', 'pipe', 'pipe'] });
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

function formatDuration(seconds: number): string {
  if (seconds < 60) {
    return `${seconds.toFixed(1)}s`;
  }
  const minutes = Math.floor(seconds / 60);
  return `${minutes}m ${(seconds - minutes * 60).toFixed(1)}s`;
}

function describeRun(result: RunResult): string {
  const { counts } = result;
  const tests = counts
    ? `${counts.passed} passed, ${counts.failed} failed, ${counts.skipped} skipped, ${counts.todo} todo`
    : 'no summary line (run did not finish)';
  const lines = [
    `[${result.name}] ${formatDuration(result.wallSeconds)} · ${tests} · exit ${result.exitCode}${result.signal ? ` (${result.signal})` : ''}`,
  ];
  lines.push(`  log: ${result.logFile}`);
  return lines.join('\n');
}

async function main() {
  if (!existsSync(runnerCli)) {
    throw new Error(`Runner not built: ${runnerCli} is missing. Run "pnpm build" first.`);
  }
  if (!existsSync(join(frontendRoot, 'vite.config.ts'))) {
    throw new Error(`frontend-dev not found at ${frontendRoot}. Set FRONTEND_DEV to its path.`);
  }

  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const runDir = join(tmpdir(), 'custom-test-runner-frontend', stamp);
  mkdirSync(runDir, { recursive: true });
  const configDir = mkdtempSync(join(tmpdir(), 'ctr-frontend-config-'));

  try {
    const configFile = writeConfig(configDir);
    console.log(`\n== running workers (isolate: false, historySchedule from config) in ${frontendRoot} ==`);
    const result = await runMode('workers', configFile, runDir);
    console.log(describeRun(result));
    process.exitCode = result.exitCode === 0 && result.counts ? 0 : 1;
  } finally {
    rmSync(configDir, { recursive: true, force: true });
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
