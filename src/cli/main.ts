import { availableParallelism } from 'node:os'
import { resolve } from 'node:path'
import { parseArgs } from 'node:util'
import { createServer, mergeConfig } from 'vite'
import { loadConfig, isEnvironment, positiveInt, errorText } from './config.js'
import { discoverTestFiles, resolveSetupFiles } from './files.js'
import { runTestFiles, reportResults } from './execution.js'
import { createViteOverrides } from './vite.js'
import type { PrewarmedWorker } from './prewarm.js'
import { createRandom, shuffleInPlace } from '../shuffle.js'

/** Parses arguments, starts Vite, and runs the discovered test files. */
export async function main(prewarmed?: PrewarmedWorker) {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      config: { type: 'string', short: 'c' },
      root: { type: 'string' },
      environment: { type: 'string' },
      maxWorkers: { type: 'string' },
      testNamePattern: { type: 'string', short: 't' },
      update: { type: 'boolean', short: 'u' },
      'vitest-alias': { type: 'boolean' },
      isolate: { type: 'boolean' },
      'no-isolate': { type: 'boolean' },
      'history-schedule': { type: 'boolean' },
      'steal-work': { type: 'boolean' },
      'sequence.shuffle': { type: 'boolean' },
      'sequence.seed': { type: 'string' },
      help: { type: 'boolean', short: 'h' },
    },
  })

  if (values.help) {
    process.stdout.write(
      'Usage: custom-test-runner [run] [file-filter...] [--root DIR] [--config FILE]\n' +
        '  -t, --testNamePattern REGEXP    Filter test names\n' +
        '  -u, --update                    Update snapshots\n' +
        '  --vitest-alias                  Resolve test imports of vitest to this runner\n' +
        '  --isolate / --no-isolate        Override test.isolate (default: from config, else true)\n' +
        '  --history-schedule              With isolate: false, balance workers by the previous run\'s durations (default on)\n' +
        '  --steal-work                    With isolate: false, idle workers take files from busy workers\n' +
        '  --sequence.shuffle              Run files and the tests in each file in a random order\n' +
        '  --sequence.seed NUMBER          Seed for --sequence.shuffle (default: random, printed)\n' +
        '  --environment node|jsdom|happy-dom\n' +
        '  --maxWorkers NUMBER\n',
    )

    return
  }

  process.env.NODE_ENV ??= 'test'
  const cwd = resolve(values.root ?? process.cwd())
  const config = await loadConfig(cwd, values.config)
  const { test = {}, ...viteConfig } = config
  if (values.isolate && values['no-isolate']) throw new TypeError('use either --isolate or --no-isolate, not both')
  const isolate = values['no-isolate'] ? false : (values.isolate ?? test.isolate ?? true)

  if (typeof isolate !== 'boolean') throw new TypeError('isolate must be a boolean')
  if (test.vmNative !== undefined && typeof test.vmNative !== 'boolean')
    throw new TypeError('vmNative must be a boolean')
  if (test.vm !== undefined && typeof test.vm !== 'boolean') throw new TypeError('vm must be a boolean')
  if (test.vm && isolate) throw new TypeError('vm requires isolate: false')

  const vm = test.vm === true

  const vitestAlias = values['vitest-alias'] ?? test.vitestAlias ?? false
  const explicitHistory = values['history-schedule'] ?? test.historySchedule

  if (explicitHistory !== undefined && typeof explicitHistory !== 'boolean')
    throw new TypeError('historySchedule must be a boolean')
  if (explicitHistory && isolate) throw new TypeError('historySchedule requires isolate: false')
  // Balancing by history only changes which worker gets which file, so it is on whenever workers are reused.
  const historySchedule = explicitHistory ?? !isolate


  const stealWork = values['steal-work'] ?? test.stealWork ?? false

  if (typeof stealWork !== 'boolean') throw new TypeError('stealWork must be a boolean')
  if (stealWork && isolate) throw new TypeError('stealWork requires isolate: false')

  const shuffle = values['sequence.shuffle'] ?? test.sequence?.shuffle ?? false

  if (typeof shuffle !== 'boolean') throw new TypeError('sequence.shuffle must be a boolean')

  // Same seed, same file and test order. Without a seed, pick one and print it so a failing order can be replayed.
  const seedValue = values['sequence.seed'] ?? test.sequence?.seed
  const seed = shuffle ? (seedValue === undefined ? Date.now() % 2 ** 31 : Number(seedValue)) : undefined

  if (seed !== undefined && !Number.isSafeInteger(seed)) throw new TypeError('sequence.seed must be an integer')

  const root = resolve(cwd, values.root ? '.' : (viteConfig.root ?? '.'))
  const mode = values.environment ?? test.environment ?? 'node'

  if (!isEnvironment(mode)) throw new Error(`Unsupported test environment: ${mode}`)

  if (vm) await prewarmed?.discard()

  // Built in the background: workers use the bundle once it exists, so the first run is not delayed.
  if (mode === 'jsdom' || (mode === 'happy-dom' && !vm))
    void import('../dom-bundle.js').then((module) => module.buildDomBundle(root, mode))

  const workers = positiveInt(
    values.maxWorkers ?? test.maxWorkers,
    'maxWorkers',
    Math.min(availableParallelism(), 8),
  )
  const testTimeout = positiveInt(test.testTimeout, 'testTimeout', 5000)
  const hookTimeout = positiveInt(test.hookTimeout, 'hookTimeout', 10000)

  if (values.testNamePattern !== undefined) new RegExp(values.testNamePattern)

  const filters = positionals[0] === 'run' ? positionals.slice(1) : positionals
  const discovered = await discoverTestFiles(root, test.include, test.exclude, filters, test.dir)

  if (!discovered.length) throw new Error(`No test files found in ${root}`)

  const files = seed === undefined ? discovered : shuffleInPlace([...discovered], createRandom(seed))

  if (seed !== undefined) process.stdout.write(`Shuffling test order with seed ${seed}\n`)

  const setup = resolveSetupFiles(root, test.setupFiles)

  // Vitest's test.env sets process variables before the config's import.meta.env is built, so VITE_* values apply.
  // for (const [name, value] of Object.entries(test.env ?? {})) process.env[name] = value
  const env = test.env ?? {};
  const keys = Object.keys(env);

  for (let i = 0; i < keys.length; i++) {
    const name = keys[i];
    process.env[name] = env[name];
  }

  const overrides = createViteOverrides(root, vitestAlias, test.server?.deps?.inline)
  const server = await createServer(mergeConfig(viteConfig, overrides))
  const results = await runTestFiles(server, files, {
    root,
    workers,
    mode,
    test,
    setup,
    vitestAlias,
    isolate,
    historySchedule,
    stealWork,
    update: values.update ?? false,
    name: values.testNamePattern,
    shuffle: seed,
    testTimeout,
    hookTimeout,
  }, prewarmed)

  reportResults(root, files, results)
}
