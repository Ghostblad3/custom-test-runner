import { execFile, spawn } from 'node:child_process';
import { promisify, parseArgs } from 'node:util';
import { access, mkdir, mkdtemp, open, readFile, rm, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { availableParallelism, cpus, tmpdir } from 'node:os';
import { isAbsolute, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const cli = resolve(root, 'dist/cli.js');
const time = '/usr/bin/time';
const execFileAsync = promisify(execFile);
const cacheRoot = resolve(tmpdir(), 'ctr-upstream-compile-cache');
const compat = (name: string) => resolve(import.meta.dirname, `${name}.compat.mts`);
const viteFiles = [
  'packages/vite/src/module-runner/__tests__/',
  ...['config', 'env', 'logger', 'oxc', 'runnerImport', 'sourcemap'].map(
    (name) => `packages/vite/src/node/__tests__/${name}.spec.ts`,
  ),
];

interface Suite {
  id: string;
  repository: string;
  subdirectory?: string;
  environment: 'node' | 'jsdom';
  vitest: string[];
  custom: string[];
  env?: NodeJS.ProcessEnv;
}

const suites: Suite[] = [
  {
    id: 'react-query',
    repository: 'tanstack-query',
    subdirectory: 'packages/react-query',
    environment: 'jsdom',
    vitest: ['--typecheck.enabled=false', '--coverage.enabled=false'],
    custom: ['--config', compat('tanstack')],
  },
  {
    id: 'vue-reactivity',
    repository: 'vue-core',
    environment: 'node',
    vitest: ['--project', 'unit', 'packages/reactivity'],
    custom: ['--config', compat('vue')],
  },
  {
    id: 'zustand',
    repository: 'zustand',
    environment: 'jsdom',
    vitest: ['--config', 'vitest.config.mts', '--coverage.enabled=false'],
    custom: ['tests/', '--config', 'vitest.config.mts', '--vitest-alias'],
  },
  {
    id: 'zod',
    repository: 'zod',
    environment: 'node',
    vitest: ['packages/zod/src/', '--config', 'vitest.root.mjs', '--typecheck.enabled=false'],
    custom: ['packages/zod/src/', '--config', 'vitest.root.mjs', '--vitest-alias'],
  },
  {
    id: 'vite',
    repository: 'vite',
    environment: 'node',
    vitest: [...viteFiles, '--config', 'vitest.config.ts'],
    custom: [...viteFiles, '--config', compat('vite'), '--vitest-alias'],
  },
  ...['server', 'unit'].map((project): Suite => ({
    id: `vueuse-${project}`,
    repository: 'vueuse',
    environment: project === 'unit' ? 'jsdom' : 'node',
    vitest: ['--project', project, '--coverage.enabled=false'],
    custom: ['--config', compat('vueuse')],
    env: { TZ: 'UTC-1', VUEUSE_PROJECT: project },
  })),
];

// Vitest always runs once per suite with its original config and default pool.
// The custom runner runs with its default isolated workers.

const { values } = parseArgs({
  options: {
    suite: { type: 'string', multiple: true },
    samples: { type: 'string', default: '3' },
    workers: { type: 'string', default: '4' },
    output: { type: 'string', default: 'BENCHMARKS.md' },
    help: { type: 'boolean', short: 'h' },
  },
});

type Runner = 'vitest' | 'workers';
type Counts = [passed: number, failed: number, skipped: number, todo: number];

interface Sample {
  runner: Runner;
  code: number;
  counts?: Counts;
  detail?: string;
  wall: number;
  user: number;
  system: number;
  rssMiB: number;
}

interface Workload extends Suite {
  cwd: string;
  baseline: string;
  commit: string;
  version: string;
  dirty: boolean;
  dom: string;
  runs: Sample[];
}

function positiveInt(value: string, option: string) {
  const number = Number(value);
  if (!Number.isSafeInteger(number) || number < 1) {
    throw new Error(`--${option} must be a positive integer`);
  }
  return number;
}

function stockResult(output: string): { counts: Counts; detail?: string } {
  const json = JSON.parse(output);
  const counts: Counts = [json.numPassedTests, json.numFailedTests, json.numPendingTests, json.numTodoTests];
  if (!counts.every((value) => Number.isSafeInteger(value) && value >= 0)) {
    throw new Error('Vitest JSON does not contain valid test counts');
  }
  const failed = json.testResults?.flatMap((file: { assertionResults: { status: string; fullName: string }[] }) =>
    file.assertionResults.filter((test) => test.status === 'failed').map((test) => test.fullName),
  );
  return { counts, detail: failed?.[0] };
}

function customResult(output: string): { counts?: Counts; detail?: string } {
  const summary = /^(\d+) passed, (\d+) failed, (\d+) skipped, (\d+) todo$/m.exec(output);
  return {
    counts: summary ? [Number(summary[1]), Number(summary[2]), Number(summary[3]), Number(summary[4])] : undefined,
    detail: /^failed (.+)$/m.exec(output)?.[1],
  };
}

// Sum simultaneous process RSS; worker threads are already included in their process RSS.
async function treeRssKiB(rootPid: number): Promise<number> {
  const { stdout } = await execFileAsync('ps', ['-e', '-o', 'pid=,ppid=,rss='], { maxBuffer: 16 * 1024 * 1024 });
  const processes = stdout
    .trim()
    .split('\n')
    .map((line) => line.trim().split(/\s+/).map(Number));
  const descendants = new Set([rootPid]);
  let previousSize = 0;
  while (previousSize !== descendants.size) {
    previousSize = descendants.size;
    for (const [pid, parent] of processes) {
      if (descendants.has(parent)) {
        descendants.add(pid);
      }
    }
  }
  return processes.reduce((sum, [pid, , rss]) => sum + (descendants.has(pid) ? rss : 0), 0);
}

async function sample(
  suite: Workload,
  runner: Runner,
  index: number,
  workers: number,
  temp: string,
  cacheDir: string,
): Promise<Sample> {
  const prefix = resolve(temp, `${suite.id}-${runner}-${index}`);
  const log = `${prefix}.log`;
  const report = `${prefix}.json`;
  const metrics = `${prefix}.time`;
  const vitest = runner === 'vitest';
  const file = await open(log, 'w');
  let code: number;
  let peakRssKiB = 0;
  try {
    code = await new Promise<number>((resolveRun, reject) => {
      const child = spawn(
        time,
        [
          '-f',
          '%e %U %S %M',
          '-o',
          metrics,
          process.execPath,
          vitest ? suite.baseline : cli,
          'run',
          `--maxWorkers=${workers}`,
          ...(vitest ? [...suite.vitest, '--reporter=json', `--outputFile=${report}`] : suite.custom),
        ],
        {
          cwd: suite.cwd,
          stdio: ['ignore', file.fd, file.fd],
          env: {
            ...process.env,
            ...suite.env,
            CI: 'true',
            NO_COLOR: '1',
            LC_ALL: 'C',
            NODE_COMPILE_CACHE: cacheDir,
            NODE_OPTIONS: '',
          },
        },
      );
      let stopped = false;
      let monitorError: unknown;
      const monitor = (async () => {
        while (!stopped) {
          peakRssKiB = Math.max(peakRssKiB, await treeRssKiB(child.pid!));
          await new Promise((done) => setTimeout(done, 100));
        }
      })().catch((error: unknown) => {
        monitorError = error;
      });
      child.once('error', (error) => {
        stopped = true;
        reject(error);
      });
      child.once('close', (status, signal) => {
        stopped = true;
        void monitor.then(() => {
          if (monitorError) {
            reject(monitorError);
          } else if (status === null) {
            reject(new Error(`${suite.id}/${runner} terminated by ${signal}`));
          } else {
            resolveRun(status);
          }
        }, reject);
      });
    });
  } finally {
    await file.close();
  }
  const output = await readFile(log, 'utf8');
  const result = vitest
    ? await readFile(report, 'utf8').then(stockResult, (error: NodeJS.ErrnoException) => {
        if (code !== 0 && error.code === 'ENOENT') {
          return { counts: undefined, detail: undefined };
        }
        throw error;
      })
    : customResult(output);
  const timing = (await readFile(metrics, 'utf8')).trim().split('\n').at(-1)?.split(/\s+/).map(Number);
  if (!timing || timing.length !== 4 || !timing.every(Number.isFinite)) {
    throw new Error(`Missing GNU time measurements for ${suite.id}/${runner}`);
  }
  const [wall, user, system, rssKiB] = timing;
  const detail = result.detail ?? (code !== 0 ? output.trim().split('\n').slice(-5).join(' ') : undefined);
  return {
    runner,
    code,
    counts: result.counts,
    detail,
    wall,
    user,
    system,
    rssMiB: Math.max(peakRssKiB, rssKiB) / 1024,
  };
}

function median(values: number[]) {
  const sorted = values.toSorted((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
}

function countsText(counts?: Counts) {
  return counts?.join('/') ?? 'unavailable';
}

function runsOf(suite: Workload, runner: Runner) {
  return suite.runs.filter((run) => run.runner === runner);
}

// A custom mode is comparable only when every run of it and of Vitest passes with identical counts.
function comparable(runs: Sample[], reference: Sample[]) {
  const all = [...runs, ...reference];
  return (
    runs.length > 0 &&
    reference.length > 0 &&
    all.every((run) => run.code === 0 && run.counts && run.counts[0] > 0 && run.counts[1] === 0) &&
    new Set(all.map((run) => countsText(run.counts))).size === 1
  );
}

type Outcome = 'faster' | 'slower' | 'tied' | 'mismatch';

function compare(suite: Workload): { outcome: Outcome; ratio: string } | undefined {
  const runs = runsOf(suite, 'workers');
  const reference = runsOf(suite, 'vitest');
  if (!runs.length) {
    return undefined;
  }
  if (!comparable(runs, reference)) {
    return { outcome: 'mismatch', ratio: 'not comparable' };
  }
  const stockWall = median(reference.map((run) => run.wall));
  const customWall = median(runs.map((run) => run.wall));
  const outcome = customWall < stockWall ? 'faster' : customWall > stockWall ? 'slower' : 'tied';
  return { outcome, ratio: `${(stockWall / customWall).toFixed(2)}x` };
}

function markdown(workloads: Workload[], samples: number, workers: number) {
  const bucket = () => ({
    faster: [] as string[],
    slower: [] as string[],
    tied: [] as string[],
    mismatch: [] as string[],
  });
  const findings = bucket();
  const lines = [
    '# Upstream test-runner benchmarks',
    '',
    `Measured ${new Date().toISOString()} with Node ${process.version} on ${process.platform}/${process.arch} (${cpus()[0]?.model}, ${availableParallelism()} available logical CPUs).`,
    `${samples} sample(s) per runner, max ${workers} workers; runners and workloads never overlap.`,
    'Vitest runs each checkout with its original config and default pool. The custom runner runs with its default isolation (`test.isolate: true`, a fresh worker per file).',
    'DOM: each suite’s environment comes from its upstream config. `jsdom` rows report the jsdom version installed in that checkout; `none` rows run in Node without a DOM.',
    'Baseline uses each checkout’s installed Vitest. Runner order rotates across samples. Each runner and workload uses a persistent Node compile-cache directory, warmed before its samples and retained between benchmark invocations. OS caches are not cleared.',
    '',
    'Wall time includes startup, collection, tests, and reporting. CPU is user + system time (see individual samples below).',
    'RSS is the peak sampled sum of resident memory across the process tree (100 ms interval); shared pages may be counted in multiple processes and brief peaks may be missed. Worker threads share their process RSS.',
    'No JavaScript heap sampler or NODE_OPTIONS preload is used because preloading changes a V8-sensitive upstream test under the custom runner. Vitest writes JSON and the custom runner writes its usual text results to files.',
    'Parity compares passed/failed/skipped/todo counts against Vitest. Speedup is reported only when every run passes with counts identical to Vitest.',
    '',
    '| Suite | Revision | DOM | Vitest counts | Workers counts | Vitest wall (s) | Workers wall (s) | Vitest / workers | Vitest RSS (MiB) | Workers RSS (MiB) |',
    '| --- | --- | --- | --- | --- | ---: | ---: | ---: | ---: | ---: |',
  ];
  const modes: Runner[] = ['vitest', 'workers'];
  const counts = (runs: Sample[]) =>
    runs.length ? [...new Set(runs.map((run) => countsText(run.counts)))].join(', ') : 'not run';
  const wall = (runs: Sample[]) => (runs.length ? median(runs.map((run) => run.wall)).toFixed(2) : 'not run');
  const memory = (runs: Sample[]) => (runs.length ? median(runs.map((run) => run.rssMiB)).toFixed(1) : 'not run');
  for (const suite of workloads) {
    const comparison = compare(suite);
    if (comparison) {
      findings[comparison.outcome].push(suite.id);
    }
    const cells = modes.map((mode) => counts(runsOf(suite, mode)));
    const walls = modes.map((mode) => wall(runsOf(suite, mode)));
    const memories = modes.map((mode) => memory(runsOf(suite, mode)));
    const ratio = comparison?.ratio ?? 'not run';
    lines.push(
      `| ${suite.id} | \`${suite.commit}\`${suite.dirty ? ' (dirty)' : ''} | ${suite.dom} | ${cells.join(' | ')} | ${walls.join(' | ')} | ${ratio} | ${memories.join(' | ')} |`,
    );
  }
  lines.push(
    '',
    'Table values are medians. Ratios are Vitest wall time divided by the custom runner’s wall time, so a value above 1x means the custom runner was faster.',
    '',
    '## Findings',
    '',
  );
  const { faster, slower, tied, mismatch } = findings;
  if (faster.length) {
    lines.push(`- workers: lower wall time than Vitest for ${faster.join(', ')}.`);
  }
  if (slower.length) {
    lines.push(`- workers: higher wall time than Vitest for ${slower.join(', ')}.`);
  }
  if (tied.length) {
    lines.push(`- workers: same measured wall time as Vitest for ${tied.join(', ')}.`);
  }
  if (mismatch.length) {
    lines.push(
      `- workers: not comparable because counts or exit statuses differ from Vitest, or no tests passed: ${mismatch.join(', ')}.`,
    );
  }
  if (samples === 1) {
    lines.push('- These are single-run observations, not stable performance estimates.');
  }
  lines.push('', '## Individual samples', '');
  for (const suite of workloads) {
    lines.push(
      `### ${suite.id} (Vitest ${suite.version}, DOM ${suite.dom})`,
      '',
      '| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |',
      '| --- | ---: | ---: | ---: | ---: | ---: | ---: |',
    );
    for (const run of suite.runs) {
      lines.push(
        `| ${run.runner} | ${run.wall.toFixed(2)} | ${run.user.toFixed(2)} | ${run.system.toFixed(2)} | ${run.rssMiB.toFixed(1)} | ${countsText(run.counts)} | ${run.code} |`,
      );
    }
    const failures = [
      ...new Set(suite.runs.flatMap((run) => (run.code !== 0 && run.detail ? [`${run.runner}: ${run.detail}`] : []))),
    ];
    lines.push(
      '',
      ...failures.map((failure) => `- ${failure.replaceAll('\n', ' ')}`),
      ...(failures.length ? [''] : []),
    );
  }
  return lines.join('\n');
}

async function main() {
  if (values.help) {
    console.log(`Usage: pnpm benchmark:upstream [--suite NAME] [--samples 3] [--workers 4] [--output BENCHMARKS.md]
Vitest always runs each workload once per sample with its original config. The custom runner runs with its default workers.
Repeat --suite to select multiple workloads in their standard serial order.
Workloads: ${suites.map((suite) => suite.id).join(', ')}`);
    return;
  }
  if (process.platform !== 'linux') {
    throw new Error('The upstream benchmark requires Linux and GNU time');
  }
  const samples = positiveInt(values.samples, 'samples');
  const workers = positiveInt(values.workers, 'workers');
  const selected = new Set(values.suite ?? suites.map((suite) => suite.id));
  for (const id of selected) {
    if (!suites.some((suite) => suite.id === id)) {
      throw new Error(`Unknown workload: ${id}`);
    }
  }
  const output = isAbsolute(values.output) ? values.output : resolve(root, values.output);
  await Promise.all([access(cli), access(time)]);
  await execFileAsync(time, ['--version']);
  const git = async (cwd: string, ...args: string[]) =>
    (await execFileAsync('git', ['--no-pager', ...args], { cwd })).stdout.trim();
  const workloads: Workload[] = [];
  for (const suite of suites.filter((suite) => selected.has(suite.id))) {
    const checkout = resolve(root, '..', suite.repository);
    const baseline = resolve(checkout, 'node_modules/vitest/vitest.mjs');
    await access(baseline);
    const { version } = JSON.parse(await readFile(resolve(baseline, '../package.json'), 'utf8'));
    const cwd = resolve(checkout, suite.subdirectory ?? '.');
    const dom =
      suite.environment === 'jsdom'
        ? `jsdom ${JSON.parse(await readFile(createRequire(resolve(cwd, 'package.json')).resolve('jsdom/package.json'), 'utf8')).version}`
        : 'none (Node)';
    workloads.push({
      ...suite,
      baseline,
      version,
      cwd,
      dom,
      commit: await git(checkout, 'rev-parse', '--short', 'HEAD'),
      dirty: !!(await git(checkout, 'status', '--porcelain')),
      runs: [],
    });
  }
  const temp = await mkdtemp(resolve(tmpdir(), 'ctr-upstream-'));
  try {
    const runners: Runner[] = ['vitest', 'workers'];
    // Each runner and workload shares one compile cache, filled by an untimed warm-up run before its samples.
    await mkdir(cacheRoot, { recursive: true });
    const cacheFor = (suite: Workload, runner: Runner) => resolve(cacheRoot, `${suite.id}-${runner}`);
    for (const suite of workloads) {
      for (const runner of runners) {
        console.log(`${suite.id}: ${runner} warm-up (untimed)`);
        const warm = await sample(suite, runner, -1, workers, temp, cacheFor(suite, runner));
        if (warm.code !== 0) {
          throw new Error(`${suite.id}/${runner} warm-up exited ${warm.code}: ${warm.detail ?? ''}`);
        }
      }
      for (let index = 0; index < samples; index++) {
        const order = runners.map((_, offset) => runners[(index + offset) % runners.length]);
        for (const runner of order) {
          console.log(`${suite.id}: ${runner} (${index + 1}/${samples})`);
          const run = await sample(suite, runner, index, workers, temp, cacheFor(suite, runner));
          suite.runs.push(run);
          console.log(
            `  ${run.wall.toFixed(2)} s | RSS ${run.rssMiB.toFixed(1)} MiB | ${countsText(run.counts)} | exit ${run.code}`,
          );
        }
      }
    }
    await writeFile(output, markdown(workloads, samples, workers));
    console.log(`Wrote ${output}`);
    if (workloads.some((suite) => !comparable(runsOf(suite, 'workers'), runsOf(suite, 'vitest')))) {
      process.exitCode = 1;
    }
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
}

await main();
