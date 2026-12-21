import type { ViteDevServer } from 'vite'
import type { Environment, TestConfig } from '../config.js'
import type { TestResult } from '../runner.js'
import { readFile } from 'node:fs/promises'
import { basename, relative } from 'node:path'
import { buildDomBundle, findDomBundle } from '../dom-bundle.js'
import { createHoistTransform } from '../modules/hoists.js'
import { errorText, isEnvironment } from './config.js'
import type { PrewarmedWorker } from './prewarm.js'
import { createFileWorker } from './worker.js'

interface ExecutionOptions {
  root: string
  workers: number
  mode: Environment
  test: TestConfig
  setup: string[]
  vitestAlias: boolean
  isolate: boolean | 'vm'
  update: boolean
  name?: string
  testTimeout: number
  hookTimeout: number
}

/** Runs all test files with a bounded worker pool and closes the Vite server afterward. */
export async function runTestFiles(
  server: ViteDevServer,
  files: string[],
  options: ExecutionOptions,
  prewarmed?: PrewarmedWorker,
): Promise<TestResult[][]> {
  const results: TestResult[][] = []

  try {
    const environment = server.environments.ssr

    if (!environment) throw new Error('Vite SSR environment is required')

    // Explicit native entry points can pass realm-sensitive values to Node addons.
    const external = environment.config.resolve.external
    const nativeEntry = Array.isArray(external) && external.some(id => id.startsWith('file://') || id.endsWith('.node'))
    const rewriteHoists = createHoistTransform()
    const bundles = new Map<Environment, string>()
    let happyDomBuild: Promise<void> | undefined
    let next = 0

    async function workerOptions(mode: Environment) {
      const settings = createWorkerOptions(options, mode)

      if (nativeEntry && settings.isolate === 'vm' && !settings.vmNative) settings.isolate = true
      if (mode === 'node') return settings

      // Retry misses: the first run can finish building the bundle during execution.
      let domBundle = bundles.get(mode) ?? findDomBundle(options.root, mode)

      if (!domBundle && mode === 'happy-dom' && settings.isolate === 'vm') {
        happyDomBuild ??= buildDomBundle(options.root, mode)

        await happyDomBuild
        domBundle = findDomBundle(options.root, mode)

        if (!domBundle) return { ...settings, isolate: true, domBundle: null }
      }

      if (domBundle) bundles.set(mode, domBundle)

      return { ...settings, domBundle: domBundle ?? null }
    }

    // The parent is idle while workers boot, so transform the first files before they ask for them.
    for (const file of files.slice(0, options.workers)) environment.warmupRequest(file).catch(() => {})

    const pool = Array.from({ length: Math.min(options.workers, files.length) }, async () => {
      let worker: ReturnType<typeof createFileWorker> | undefined

      async function closeWorker(): Promise<void> {
        const previous = worker

        worker = undefined
        await previous?.close()
      }

      try {
        while (next < files.length) {
          const index = next++
          const file = files[index]

          try {
            const source = await readFile(file, 'utf8')
            const override = source.match(
              /^\s*(?:\/[/*]+|\*)\s*@(?:custom-test-runner|vitest)-environment[ \t]+([\w-]+)/m,
            )?.[1]

            if (override !== undefined && !isEnvironment(override))
              throw new Error(`Unsupported test environment: ${override}`)

            const fileEnvironment = override ?? options.mode

            if (worker && worker.environment !== fileEnvironment) await closeWorker()

            worker ??= createFileWorker(environment, await workerOptions(fileEnvironment), rewriteHoists, prewarmed)

            const { results: fileResults, reusable } = await worker.run(file)

            if (!reusable) await closeWorker()

            results[index] = fileResults

            if (!fileResults.length) throw new Error(`No tests collected in ${basename(file)}`)
          } catch (error) {
            results[index] = [{ name: 'file', status: 'failed', errors: [errorText(error)] }]
            await closeWorker()
          }
        }
      } finally {
        await closeWorker()
      }
    })

    await Promise.all(pool)

    return results
  } finally {
    await server.close()
  }
}

/** Converts CLI settings into the structured data expected by each worker. */
function createWorkerOptions(options: ExecutionOptions, environment: Environment) {
  return {
    root: options.root,
    environment,
    environmentOptions: options.test.environmentOptions,
    setup: options.setup,
    globals: options.test.globals ?? false,
    restoreMocks: options.test.restoreMocks ?? false,
    clearMocks: options.test.clearMocks ?? false,
    vitestAlias: options.vitestAlias,
    isolate: options.isolate,
    vmNative: options.test.vmNative,
    update: options.update,
    name: options.name,
    testTimeout: options.testTimeout,
    hookTimeout: options.hookTimeout,
  }
}

/** Writes per-test outcomes and sets the process exit code for failed tests. */
export function reportResults(root: string, files: string[], results: TestResult[][]): void {
  const counts = { passed: 0, failed: 0, skipped: 0, todo: 0 }

  for (let index = 0, n = results.length; index < n; index++) {
    const cases = results[index]
    const file = relative(root, files[index]).replaceAll('\\', '/')

    for (let i = 0, m = cases.length; i < m; i++) {
      const result = cases[i]

      counts[result.status]++
      const line = `${result.status} ${file} > ${result.name}\n`

      if (result.errors) process.stderr.write(`${line}${result.errors.join('\n')}\n`)
      else process.stdout.write(line)
    }
  }

  process.stdout.write(
    `${counts.passed} passed, ${counts.failed} failed, ${counts.skipped} skipped, ${counts.todo} todo\n`,
  )

  if (counts.failed) process.exitCode = 1
}
