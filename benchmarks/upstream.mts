import { execFileSync, spawn } from 'node:child_process'
import { access, mkdtemp, open, readFile, rm, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { availableParallelism, cpus, tmpdir } from 'node:os'
import { isAbsolute, resolve } from 'node:path'
import { parseArgs } from 'node:util'

const root = resolve(import.meta.dirname, '..')
const cli = resolve(root, 'dist/cli.js')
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
  environment: 'node' | 'jsdom'
  vitest: string[]
  custom: string[]
  env?: NodeJS.ProcessEnv
}

const suites: Suite[] = [
  {
    id: 'react-query', repository: 'tanstack-query', subdirectory: 'packages/react-query', environment: 'jsdom',
    vitest: ['--typecheck.enabled=false', '--coverage.enabled=false'],
    custom: ['--config', compat('tanstack')],
  },
  {
    id: 'vue-reactivity', repository: 'vue-core', environment: 'node',
    vitest: ['--project', 'unit', 'packages/reactivity'],
    custom: ['--config', compat('vue')],
  },
  {
    id: 'zustand', repository: 'zustand', environment: 'jsdom',
    vitest: ['--config', 'vitest.config.mts', '--coverage.enabled=false'],
    custom: ['tests/', '--config', 'vitest.config.mts', '--vitest-alias'],
  },
  {
    id: 'zod', repository: 'zod', environment: 'node',
    vitest: ['packages/zod/src/', '--config', 'vitest.root.mjs', '--typecheck.enabled=false'],
    custom: ['packages/zod/src/', '--config', 'vitest.root.mjs', '--vitest-alias'],
  },
  {
    id: 'vite', repository: 'vite', environment: 'node',
    vitest: [...viteFiles, '--config', 'vitest.config.ts'],
    custom: [...viteFiles, '--config', compat('vite'), '--vitest-alias'],
  },
  ...['server', 'unit'].map((project): Suite => ({
    id: `vueuse-${project}`, repository: 'vueuse', environment: project === 'unit' ? 'jsdom' : 'node',
    vitest: ['--project', project, '--coverage.enabled=false'],
    custom: ['--config', compat('vueuse')],
    env: { TZ: 'UTC-1', VUEUSE_PROJECT: project },
  })),
]

// Vitest always runs once per suite with its original config and default pool.
// Custom runner modes: `workers` (default isolated workers) and `vm` (VM isolation).
const pools = ['workers', 'vm'] as const
type Pool = (typeof pools)[number]

const { values } = parseArgs({
  options: {
    suite: { type: 'string', multiple: true },
    pool: { type: 'string', default: 'all' },
    samples: { type: 'string', default: '3' },
    workers: { type: 'string', default: '4' },
    output: { type: 'string', default: 'BENCHMARKS.md' },
    help: { type: 'boolean', short: 'h' },
  },
})

type Runner = 'vitest' | Pool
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
}

interface Workload extends Suite {
  cwd: string
  baseline: string
  commit: string
  version: string
  dirty: boolean
  dom: string
  vmConfig?: string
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

function customArgs(suite: Workload, runner: Runner) {
  if (runner === 'workers') return suite.custom
  const index = suite.custom.indexOf('--config')
  if (index < 0 || !suite.vmConfig) throw new Error(`${suite.id} needs a --config entry for VM mode`)
  return suite.custom.with(index + 1, suite.vmConfig)
}

async function sample(suite: Workload, runner: Runner, index: number, workers: number, temp: string, cacheDir: string): Promise<Sample> {
  const prefix = resolve(temp, `${suite.id}-${runner}-${index}`)
  const log = `${prefix}.log`
  const report = `${prefix}.json`
  const metrics = `${prefix}.time`
  const vitest = runner === 'vitest'
  const file = await open(log, 'w')
  let code: number
  try {
    code = await new Promise<number>((resolveRun, reject) => {
      const child = spawn(time, [
        '-f', '%e %U %S %M', '-o', metrics,
        process.execPath, vitest ? suite.baseline : cli, 'run', `--maxWorkers=${workers}`,
        ...(vitest
          ? [...suite.vitest, '--reporter=json', `--outputFile=${report}`]
          : customArgs(suite, runner)),
      ], {
        cwd: suite.cwd,
        stdio: ['ignore', file.fd, file.fd],
        env: {
          ...process.env,
          ...suite.env,
          CI: 'true', NO_COLOR: '1', LC_ALL: 'C',
          NODE_COMPILE_CACHE: cacheDir,
          NODE_OPTIONS: '',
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
  const [wall, user, system, rssKiB] = timing
  const detail = result.detail ?? (code !== 0 ? output.trim().split('\n').slice(-5).join(' ') : undefined)
  return {
    runner, code, counts: result.counts, detail, wall, user, system,
    rssMiB: rssKiB / 1024,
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

function runsOf(suite: Workload, runner: Runner) {
  return suite.runs.filter((run) => run.runner === runner)
}

// A custom mode is comparable only when every run of it and of Vitest passes with identical counts.
function comparable(runs: Sample[], reference: Sample[]) {
  const all = [...runs, ...reference]
  return runs.length > 0 && reference.length > 0
    && all.every((run) => run.code === 0 && run.counts && run.counts[0] > 0 && run.counts[1] === 0)
    && new Set(all.map((run) => countsText(run.counts))).size === 1
}

type Outcome = 'faster' | 'slower' | 'tied' | 'mismatch'

function compare(suite: Workload, pool: Pool): { outcome: Outcome; ratio: string } | undefined {
  const runs = runsOf(suite, pool)
  const reference = runsOf(suite, 'vitest')
  if (!runs.length) return undefined
  if (!comparable(runs, reference)) return { outcome: 'mismatch', ratio: 'not comparable' }
  const stockWall = median(reference.map((run) => run.wall))
  const customWall = median(runs.map((run) => run.wall))
  const outcome = customWall < stockWall ? 'faster' : customWall > stockWall ? 'slower' : 'tied'
  return { outcome, ratio: `${(stockWall / customWall).toFixed(2)}x` }
}

function markdown(workloads: Workload[], samples: number, workers: number) {
  const bucket = () => ({ faster: [] as string[], slower: [] as string[], tied: [] as string[], mismatch: [] as string[] })
  const findings: Record<Pool, ReturnType<typeof bucket>> = { workers: bucket(), vm: bucket() }
  const lines = [
    '# Upstream test-runner benchmarks',
    '',
    `Measured ${new Date().toISOString()} with Node ${process.version} on ${process.platform}/${process.arch} (${cpus()[0]?.model}, ${availableParallelism()} available logical CPUs).`,
    `${samples} sample(s) per runner, max ${workers} workers; runners and workloads never overlap.`,
    'Vitest runs each checkout with its original config and default pool. The custom runner runs in two modes: `workers` uses its default isolation (`test.isolate: true`, a fresh worker per file), and `vm` uses `test.isolate: \'vm\'` and `vmNative: true` through a generated config wrapper around each suite’s config.',
    'DOM: each suite’s environment comes from its upstream config. `jsdom` rows report the jsdom version installed in that checkout; `none` rows run in Node without a DOM.',
    'Baseline uses each checkout’s installed Vitest. Runner order rotates across samples. Each runner and workload shares one Node compile-cache directory, filled by an untimed warm-up run before its samples. OS caches are not cleared.',
    '',
    'Wall time includes startup, collection, tests, and reporting. CPU is user + system time (see individual samples below).',
    'RSS is GNU time’s peak resident set size for the largest process, not the sum of simultaneous child processes. Worker threads share their process RSS.',
    'No JavaScript heap sampler or NODE_OPTIONS preload is used because preloading changes a V8-sensitive upstream test under the custom runner. Vitest writes JSON and the custom runner writes its usual text results to files.',
    'Parity compares passed/failed/skipped/todo counts against Vitest. Speedup is reported only when every run passes with counts identical to Vitest. `not run` means that mode was not selected with `--pool`.',
    'See the [bulk inline snapshot benchmarks](./performance.md#bulk-inline-snapshot-updates) for update speed and JavaScript heap measurements.',
    '',
    '| Suite | Revision | DOM | Vitest counts | Workers counts | VM counts | Vitest wall (s) | Workers wall (s) | VM wall (s) | Vitest / workers | Vitest / VM | Vitest RSS (MiB) | Workers RSS (MiB) | VM RSS (MiB) |',
    '| --- | --- | --- | --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |',
  ]
  const modes: Runner[] = ['vitest', ...pools]
  const counts = (runs: Sample[]) => runs.length ? [...new Set(runs.map((run) => countsText(run.counts)))].join(', ') : 'not run'
  const wall = (runs: Sample[]) => runs.length ? median(runs.map((run) => run.wall)).toFixed(2) : 'not run'
  const memory = (runs: Sample[]) => runs.length ? median(runs.map((run) => run.rssMiB)).toFixed(1) : 'not run'
  for (const suite of workloads) {
    const comparisons = pools.map((pool) => compare(suite, pool))
    pools.forEach((pool, index) => {
      const result = comparisons[index]
      if (result) findings[pool][result.outcome].push(suite.id)
    })
    const cells = modes.map((mode) => counts(runsOf(suite, mode)))
    const walls = modes.map((mode) => wall(runsOf(suite, mode)))
    const memories = modes.map((mode) => memory(runsOf(suite, mode)))
    const ratios = comparisons.map((result) => result?.ratio ?? 'not run')
    lines.push(`| ${suite.id} | \`${suite.commit}\`${suite.dirty ? ' (dirty)' : ''} | ${suite.dom} | ${cells.join(' | ')} | ${walls.join(' | ')} | ${ratios.join(' | ')} | ${memories.join(' | ')} |`)
  }
  lines.push('', 'Table values are medians. Ratios are Vitest wall time divided by the custom runner’s wall time, so a value above 1x means the custom runner was faster.', '', '## Findings', '')
  for (const pool of pools) {
    const { faster, slower, tied, mismatch } = findings[pool]
    if (faster.length) lines.push(`- ${pool}: lower wall time than Vitest for ${faster.join(', ')}.`)
    if (slower.length) lines.push(`- ${pool}: higher wall time than Vitest for ${slower.join(', ')}.`)
    if (tied.length) lines.push(`- ${pool}: same measured wall time as Vitest for ${tied.join(', ')}.`)
    if (mismatch.length) lines.push(`- ${pool}: not comparable because counts or exit statuses differ from Vitest, or no tests passed: ${mismatch.join(', ')}.`)
  }
  if (samples === 1) lines.push('- These are single-run observations, not stable performance estimates.')
  lines.push('', '## Individual samples', '')
  for (const suite of workloads) {
    lines.push(`### ${suite.id} (Vitest ${suite.version}, DOM ${suite.dom})`, '',
      '| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |',
      '| --- | ---: | ---: | ---: | ---: | ---: | ---: |')
    for (const run of suite.runs) {
      lines.push(`| ${run.runner} | ${run.wall.toFixed(2)} | ${run.user.toFixed(2)} | ${run.system.toFixed(2)} | ${run.rssMiB.toFixed(1)} | ${countsText(run.counts)} | ${run.code} |`)
    }
    const failures = [...new Set(suite.runs.flatMap((run) => run.code !== 0 && run.detail ? [`${run.runner}: ${run.detail}`] : []))]
    lines.push('', ...failures.map((failure) => `- ${failure.replaceAll('\n', ' ')}`), ...(failures.length ? [''] : []))
  }
  return lines.join('\n')
}

async function main() {
  if (values.help) {
    console.log(`Usage: pnpm benchmark:upstream [--suite NAME] [--pool workers|vm|all] [--samples 3] [--workers 4] [--output BENCHMARKS.md]
Vitest always runs each workload once per sample with its original config. --pool selects the custom runner modes to compare against it.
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
  if (values.pool !== 'all' && !pools.includes(values.pool as Pool)) throw new Error('--pool must be workers, vm, or all')
  const selectedPools = pools.filter((pool) => values.pool === 'all' || pool === values.pool)
  await Promise.all([access(cli), access(time)])
  execFileSync(time, ['--version'], { stdio: 'pipe' })
  const git = (cwd: string, ...args: string[]) =>
    execFileSync('git', ['--no-pager', ...args], { cwd, encoding: 'utf8' }).trim()
  const workloads: Workload[] = []
  for (const suite of suites.filter((suite) => selected.has(suite.id))) {
    const checkout = resolve(root, '..', suite.repository)
    const baseline = resolve(checkout, 'node_modules/vitest/vitest.mjs')
    await access(baseline)
    const { version } = JSON.parse(await readFile(resolve(baseline, '../package.json'), 'utf8'))
    const cwd = resolve(checkout, suite.subdirectory ?? '.')
    const dom = suite.environment === 'jsdom'
      ? `jsdom ${JSON.parse(await readFile(createRequire(resolve(cwd, 'package.json')).resolve('jsdom/package.json'), 'utf8')).version}`
      : 'none (Node)'
    workloads.push({
      ...suite, baseline, version, cwd, dom,
      commit: git(checkout, 'rev-parse', '--short', 'HEAD'),
      dirty: !!git(checkout, 'status', '--porcelain'), runs: [],
    })
  }
  const temp = await mkdtemp(resolve(tmpdir(), 'ctr-upstream-'))
  try {
    if (selectedPools.includes('vm')) {
      for (const suite of workloads) {
        // The CLI only reads isolation from config, so VM runs load a wrapper that enables it.
        const index = suite.custom.indexOf('--config')
        const base = resolve(suite.cwd, suite.custom[index + 1])
        suite.vmConfig = resolve(temp, `${suite.id}.vm.mts`)
        await writeFile(suite.vmConfig, [
          `import config from ${JSON.stringify(base)}`,
          'export default { ...config, test: { ...config.test, isolate: \'vm\', vmNative: true } }',
          '',
        ].join('\n'))
      }
    }
    const runners: Runner[] = ['vitest', ...selectedPools]
    // Each runner and workload shares one compile cache, filled by an untimed warm-up run before its samples.
    const cacheFor = (suite: Workload, runner: Runner) => resolve(temp, `${suite.id}-${runner}.cache`)
    for (const suite of workloads) {
      for (const runner of runners) {
        console.log(`${suite.id}: ${runner} warm-up (untimed)`)
        const warm = await sample(suite, runner, -1, workers, temp, cacheFor(suite, runner))
        if (warm.code !== 0) throw new Error(`${suite.id}/${runner} warm-up exited ${warm.code}: ${warm.detail ?? ''}`)
      }
      for (let index = 0; index < samples; index++) {
        const order = runners.map((_, offset) => runners[(index + offset) % runners.length])
        for (const runner of order) {
          console.log(`${suite.id}: ${runner} (${index + 1}/${samples})`)
          const run = await sample(suite, runner, index, workers, temp, cacheFor(suite, runner))
          suite.runs.push(run)
          console.log(`  ${run.wall.toFixed(2)} s | RSS ${run.rssMiB.toFixed(1)} MiB | ${countsText(run.counts)} | exit ${run.code}`)
        }
      }
    }
    await writeFile(output, markdown(workloads, samples, workers))
    console.log(`Wrote ${output}`)
    if (workloads.some((suite) => selectedPools.some((pool) => !comparable(runsOf(suite, pool), runsOf(suite, 'vitest'))))) {
      process.exitCode = 1
    }
  } finally {
    await rm(temp, { recursive: true, force: true })
  }
}

await main()
