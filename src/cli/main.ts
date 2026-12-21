import { availableParallelism } from 'node:os'
import { resolve } from 'node:path'
import { parseArgs } from 'node:util'
import { createServer, mergeConfig } from 'vite'
import { loadConfig, isEnvironment, positiveInt, errorText } from './config.js'
import { discoverTestFiles, resolveSetupFiles } from './files.js'
import { runTestFiles, reportResults } from './execution.js'
import { createViteOverrides } from './vite.js'
import type { PrewarmedWorker } from './prewarm.js'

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
      help: { type: 'boolean', short: 'h' },
    },
  })

  if (values.help) {
    process.stdout.write(
      'Usage: custom-test-runner [run] [file-filter...] [--root DIR] [--config FILE]\n' +
        '  -t, --testNamePattern REGEXP    Filter test names\n' +
        '  -u, --update                    Update snapshots\n' +
        '  --vitest-alias                  Resolve test imports of vitest to this runner\n' +
        '  --environment node|jsdom|happy-dom\n' +
        '  --maxWorkers NUMBER\n',
    )

    return
  }

  process.env.NODE_ENV ??= 'test'
  const cwd = resolve(values.root ?? process.cwd())
  const config = await loadConfig(cwd, values.config)
  const { test = {}, ...viteConfig } = config
  const isolate = test.isolate ?? true

  if (typeof isolate !== 'boolean' && isolate !== 'vm')
    throw new TypeError('isolate must be a boolean or "vm"')
  if (test.vmNative !== undefined && typeof test.vmNative !== 'boolean')
    throw new TypeError('vmNative must be a boolean')

  const vitestAlias = values['vitest-alias'] ?? test.vitestAlias ?? false
  const root = resolve(cwd, values.root ? '.' : (viteConfig.root ?? '.'))
  const mode = values.environment ?? test.environment ?? 'node'

  if (!isEnvironment(mode)) throw new Error(`Unsupported test environment: ${mode}`)

  if (isolate === 'vm') await prewarmed?.discard()

  // Built in the background: workers use the bundle once it exists, so the first run is not delayed.
  if (mode === 'jsdom' || (mode === 'happy-dom' && isolate !== 'vm'))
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
  const files = await discoverTestFiles(root, test.include, test.exclude, filters)

  if (!files.length) throw new Error(`No test files found in ${root}`)

  const setup = resolveSetupFiles(root, test.setupFiles)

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
    update: values.update ?? false,
    name: values.testNamePattern,
    testTimeout,
    hookTimeout,
  }, prewarmed)

  reportResults(root, files, results)
}
