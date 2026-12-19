import { execFileSync, spawn } from 'node:child_process'
import { access, mkdtemp, open, readFile, rm, writeFile } from 'node:fs/promises'
import { availableParallelism, cpus, tmpdir } from 'node:os'
import { isAbsolute, resolve } from 'node:path'
import { parseArgs } from 'node:util'

const root = resolve(import.meta.dirname, '..')
const cli = resolve(root, 'dist/cli.js')
const probe = resolve(import.meta.dirname, 'heap-probe.cjs')
const time = '/usr/bin/time'
const compat = (name: string) => resolve(import.meta.dirname, `${name}.compat.mts`)
const viteFiles = [
  'packages/vite/src/module-runner/__tests__/',
  ...['config', 'env', 'logger', 'oxc', 'runnerImport', 'sourcemap'].map(
    (name) => `packages/vite/src/node/__tests__/${name}.spec.ts`,
  ),
]

interface Suite {
  id: string
  repository: string
  subdirectory?: string
  vitest: string[]
  custom: string[]
  env?: NodeJS.ProcessEnv
}

const suites: Suite[] = [
  {
    id: 'react-query', repository: 'tanstack-query', subdirectory: 'packages/react-query',
    vitest: ['--typecheck.enabled=false', '--coverage.enabled=false'],
    custom: ['--config', compat('tanstack')],
  },
  {
    id: 'vue-reactivity', repository: 'vue-core',
    vitest: ['--project', 'unit', 'packages/reactivity'],
    custom: ['--config', compat('vue')],
  },
  {
    id: 'zustand', repository: 'zustand',
    vitest: ['--config', 'vitest.config.mts', '--coverage.enabled=false'],
    custom: ['tests/', '--config', 'vitest.config.mts', '--vitest-alias'],
  },
  {
    id: 'zod', repository: 'zod',
    vitest: ['packages/zod/src/', '--config', 'vitest.root.mjs', '--typecheck.enabled=false'],
    custom: ['packages/zod/src/', '--config', 'vitest.root.mjs', '--vitest-alias'],
  },
  {
    id: 'vite', repository: 'vite',
    vitest: [...viteFiles, '--config', 'vitest.config.ts'],
    custom: [...viteFiles, '--config', 'vitest.config.ts', '--vitest-alias'],
  },
  ...['server', 'unit'].map((project) => ({
    id: `vueuse-${project}`, repository: 'vueuse',
    vitest: ['--project', project, '--coverage.enabled=false'],
    custom: ['--config', compat('vueuse')],
    env: { TZ: 'UTC-1', VUEUSE_PROJECT: project },
  })),
]

const { values } = parseArgs({
  options: {
    suite: { type: 'string', multiple: true },
    samples: { type: 'string', default: '3' },
    workers: { type: 'string', default: '2' },
    output: { type: 'string', default: 'BENCHMARKS.md' },
    help: { type: 'boolean', short: 'h' },
  },
})

type Runner = 'vitest' | 'custom'
type Counts = [passed: number, failed: number, skipped: number, todo: number]

interface Sample {
  runner: Runner
  code: number
  counts?: Counts
  detail?: string
  wall: number
  user: number
  system: number
  rssMiB: number
  heapMiB: number
  isolates: number
}

interface Workload extends Suite {
  cwd: string
  baseline: string
  commit: string
  version: string
  dirty: boolean
  runs: Sample[]
}

function positiveInt(value: string, option: string) {
  const number = Number(value)
  if (!Number.isSafeInteger(number) || number < 1) throw new Error(`--${option} must be a positive integer`)
  return number
}

function stockResult(output: string): { counts: Counts; detail?: string } {
  const json = JSON.parse(output)
  const counts: Counts = [json.numPassedTests, json.numFailedTests, json.numPendingTests, json.numTodoTests]
  if (!counts.every((value) => Number.isSafeInteger(value) && value >= 0)) {
    throw new Error('Vitest JSON does not contain valid test counts')
  }
  const failed = json.testResults?.flatMap((file: { assertionResults: { status: string; fullName: string }[] }) =>
    file.assertionResults.filter((test) => test.status === 'failed').map((test) => test.fullName),
  )
  return { counts, detail: failed?.[0] }
}

function customResult(output: string): { counts?: Counts; detail?: string } {
  const summary = /^(\d+) passed, (\d+) failed, (\d+) skipped, (\d+) todo$/m.exec(output)
  return {
    counts: summary ? [Number(summary[1]), Number(summary[2]), Number(summary[3]), Number(summary[4])] : undefined,
    detail: /^failed (.+)$/m.exec(output)?.[1],
  }
}

async function sample(suite: Workload, runner: Runner, index: number, workers: number, temp: string): Promise<Sample> {
  const prefix = resolve(temp, `${suite.id}-${runner}-${index}`)
  const log = `${prefix}.log`
  const report = `${prefix}.json`
  const metrics = `${prefix}.time`
  const heap = `${prefix}.heap`
  const vitest = runner === 'vitest'
  const file = await open(log, 'w')
  let code: number
  try {
    code = await new Promise<number>((resolveRun, reject) => {
      const child = spawn(time, [
        '-f', '%e %U %S %M', '-o', metrics,
        process.execPath, vitest ? suite.baseline : cli, 'run', `--maxWorkers=${workers}`,
        ...(vitest ? [...suite.vitest, '--reporter=json', `--outputFile=${report}`] : suite.custom),
      ], {
        cwd: suite.cwd,
        stdio: ['ignore', file.fd, file.fd],
        env: {
          ...process.env,
          ...suite.env,
          CI: 'true', NO_COLOR: '1', LC_ALL: 'C',
          NODE_COMPILE_CACHE: `${prefix}.cache`,
          NODE_OPTIONS: [process.env.NODE_OPTIONS, `--require ${JSON.stringify(probe)}`].filter(Boolean).join(' '),
          CTR_BENCH_HEAP_FILE: heap,
        },
      })
      child.once('error', reject)
      child.once('close', (status, signal) => {
        if (status === null) reject(new Error(`${suite.id}/${runner} terminated by ${signal}`))
        else resolveRun(status)
      })
    })
  } finally {
    await file.close()
  }
  const output = await readFile(log, 'utf8')
  const result = vitest
    ? await readFile(report, 'utf8').then(stockResult, (error: NodeJS.ErrnoException) => {
      if (code !== 0 && error.code === 'ENOENT') return { counts: undefined, detail: undefined }
      throw error
    })
    : customResult(output)
  const timing = (await readFile(metrics, 'utf8')).trim().split('\n').at(-1)?.split(/\s+/).map(Number)
  if (!timing || timing.length !== 4 || !timing.every(Number.isFinite)) {
    throw new Error(`Missing GNU time measurements for ${suite.id}/${runner}`)
  }
  const isolates = new Set<string>()
  let peak = 0
  for (const [, isolate, bytes] of (await readFile(heap, 'utf8')).matchAll(/^(\d+:\d+) (\d+)$/gm)) {
    isolates.add(isolate)
    peak = Math.max(peak, Number(bytes))
  }
  if (!isolates.size) throw new Error(`No V8 heap measurements for ${suite.id}/${runner}`)
  const [wall, user, system, rssKiB] = timing
  const detail = result.detail ?? (code !== 0 ? output.trim().split('\n').slice(-5).join(' ') : undefined)
  return {
    runner, code, counts: result.counts, detail, wall, user, system,
    rssMiB: rssKiB / 1024, heapMiB: peak / 1024 ** 2, isolates: isolates.size,
  }
}

function median(values: number[]) {
  const sorted = values.toSorted((a, b) => a - b)
  const middle = Math.floor(sorted.length / 2)
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2
}

function countsText(counts?: Counts) {
  return counts?.join('/') ?? 'unavailable'
}

function matched(runs: Sample[]) {
  return runs.every((run) => run.code === 0 && run.counts && run.counts[0] > 0 && run.counts[1] === 0)
    && new Set(runs.map((run) => countsText(run.counts))).size === 1
}

function markdown(workloads: Workload[], samples: number, workers: number) {
  const faster: string[] = []
  const slower: string[] = []
  const tied: string[] = []
  const mismatches: string[] = []
  const lines = [
    '# Upstream test-runner benchmarks',
    '',
    `Measured ${new Date().toISOString()} with Node ${process.version} on ${process.platform}/${process.arch} (${cpus()[0]?.model}, ${availableParallelism()} available logical CPUs).`,
    `${samples} sample(s) per runner, max ${workers} workers; runners and workloads never overlap.`,
    'Baseline uses each checkout’s installed Vitest. Starts alternate between runners across samples; each invocation gets a fresh Node compile-cache directory. OS caches are not cleared.',
    '',
    'Wall time includes startup, collection, tests, and reporting. CPU is user + system time (see individual samples below).',
    'RSS is GNU time’s peak resident set size for the largest process, not the sum of simultaneous child processes. Worker threads share their process RSS.',
    'Heap is the largest sampled **used V8 heap** of any single Node isolate (main process, worker thread, or child), not allocated capacity or total heap. The same 20 ms probe runs on both and can miss brief peaks.',
    'Vitest writes JSON and the custom runner writes its usual text results to files. Counts are passed/failed/skipped/todo. Speedup is reported only when all runs pass with identical counts.',
    '',
    '| Suite | Revision | Vitest | Custom | Vitest wall (s) | Custom wall (s) | Vitest RSS / heap (MiB) | Custom RSS / heap (MiB) | Vitest / custom wall |',
    '| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |',
  ]
  for (const suite of workloads) {
    const stock = suite.runs.filter((run) => run.runner === 'vitest')
    const custom = suite.runs.filter((run) => run.runner === 'custom')
    const stockWall = median(stock.map((run) => run.wall))
    const customWall = median(custom.map((run) => run.wall))
    const count = (runs: Sample[]) => [...new Set(runs.map((run) => countsText(run.counts)))].join(', ')
    const memory = (runs: Sample[]) => `${median(runs.map((run) => run.rssMiB)).toFixed(1)} / ${median(runs.map((run) => run.heapMiB)).toFixed(1)}`
    const comparable = matched(suite.runs)
    if (!comparable) mismatches.push(suite.id)
    else if (customWall < stockWall) faster.push(suite.id)
    else if (customWall > stockWall) slower.push(suite.id)
    else tied.push(suite.id)
    const ratio = comparable && customWall > 0 ? `${(stockWall / customWall).toFixed(2)}x` : 'not comparable'
    lines.push(`| ${suite.id} | \`${suite.commit}\`${suite.dirty ? ' (dirty)' : ''} | ${count(stock)} | ${count(custom)} | ${stockWall.toFixed(2)} | ${customWall.toFixed(2)} | ${memory(stock)} | ${memory(custom)} | ${ratio} |`)
  }
  lines.push('', 'Table values are medians. A ratio above 1x means the custom runner was faster for that workload.', '', '## Findings', '')
  if (faster.length) lines.push(`- Lower custom runner wall time: ${faster.join(', ')}.`)
  if (slower.length) lines.push(`- Higher custom runner wall time: ${slower.join(', ')}.`)
  if (tied.length) lines.push(`- Same measured wall time: ${tied.join(', ')}.`)
  if (mismatches.length) lines.push(`- Not comparable because counts or exit statuses differ, or no tests passed: ${mismatches.join(', ')}.`)
  if (samples === 1) lines.push('- These are single-run observations, not stable performance estimates.')
  lines.push('', '## Individual samples', '')
  for (const suite of workloads) {
    lines.push(`### ${suite.id} (Vitest ${suite.version})`, '',
      '| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Used heap (MiB) | Isolates sampled | Counts | Exit |',
      '| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |')
    for (const run of suite.runs) {
      lines.push(`| ${run.runner} | ${run.wall.toFixed(2)} | ${run.user.toFixed(2)} | ${run.system.toFixed(2)} | ${run.rssMiB.toFixed(1)} | ${run.heapMiB.toFixed(1)} | ${run.isolates} | ${countsText(run.counts)} | ${run.code} |`)
    }
    const failures = [...new Set(suite.runs.flatMap((run) => run.code !== 0 && run.detail ? [`${run.runner}: ${run.detail}`] : []))]
    lines.push('', ...failures.map((failure) => `- ${failure.replaceAll('\n', ' ')}`), ...(failures.length ? [''] : []))
  }
  return lines.join('\n')
}

async function main() {
  if (values.help) {
    console.log(`Usage: pnpm benchmark:upstream [--suite NAME] [--samples 3] [--workers 2] [--output BENCHMARKS.md]
Repeat --suite to select multiple workloads in their standard serial order.
Workloads: ${suites.map((suite) => suite.id).join(', ')}`)
    return
  }
  if (process.platform !== 'linux') throw new Error('The upstream benchmark requires Linux and GNU time')
  const samples = positiveInt(values.samples, 'samples')
  const workers = positiveInt(values.workers, 'workers')
  const selected = new Set(values.suite ?? suites.map((suite) => suite.id))
  for (const id of selected) {
    if (!suites.some((suite) => suite.id === id)) throw new Error(`Unknown workload: ${id}`)
  }
  const output = isAbsolute(values.output) ? values.output : resolve(root, values.output)
  await Promise.all([access(cli), access(probe), access(time)])
  execFileSync(time, ['--version'], { stdio: 'pipe' })
  const git = (cwd: string, ...args: string[]) =>
    execFileSync('git', ['--no-pager', ...args], { cwd, encoding: 'utf8' }).trim()
  const workloads: Workload[] = []
  for (const suite of suites.filter((suite) => selected.has(suite.id))) {
    const checkout = resolve(root, '..', suite.repository)
    const baseline = resolve(checkout, 'node_modules/vitest/vitest.mjs')
    await access(baseline)
    const { version } = JSON.parse(await readFile(resolve(baseline, '../package.json'), 'utf8'))
    workloads.push({
      ...suite, baseline, version, cwd: resolve(checkout, suite.subdirectory ?? '.'),
      commit: git(checkout, 'rev-parse', '--short', 'HEAD'),
      dirty: !!git(checkout, 'status', '--porcelain'), runs: [],
    })
  }
  const temp = await mkdtemp(resolve(tmpdir(), 'ctr-upstream-'))
  try {
    for (const suite of workloads) {
      for (let index = 0; index < samples; index++) {
        const order: Runner[] = index % 2 === 0 ? ['vitest', 'custom'] : ['custom', 'vitest']
        for (const runner of order) {
          console.log(`${suite.id}: ${runner} (${index + 1}/${samples})`)
          const run = await sample(suite, runner, index, workers, temp)
          suite.runs.push(run)
          console.log(`  ${run.wall.toFixed(2)} s | RSS ${run.rssMiB.toFixed(1)} MiB | heap ${run.heapMiB.toFixed(1)} MiB | ${countsText(run.counts)} | exit ${run.code}`)
        }
      }
    }
    await writeFile(output, markdown(workloads, samples, workers))
    console.log(`Wrote ${output}`)
    if (workloads.some((suite) => !matched(suite.runs))) process.exitCode = 1
  } finally {
    await rm(temp, { recursive: true, force: true })
  }
}

await main()
