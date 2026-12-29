import type { WorkerOptions } from './protocol.js'
import { type TestResult,errorText,runCollected,withCollection,within } from '../runner.js'
import { registerHooks } from 'node:module'
import { setupEnvironment } from './environment.js'
import * as api from '../index.js'
import { createModuleLoader } from '../modules/loader.js'
import { configureSnapshots, saveSnapshots } from '../snapshots.js'

const realImmediate = globalThis.setImmediate

async function runFile(file: string, runner: ReturnType<typeof createModuleLoader>, options: WorkerOptions): Promise<TestResult[]> {
  const unhandled: unknown[] = []
  const capture = (event: 'unhandledRejection' | 'uncaughtException') => (error: unknown) => {
    if (process.listenerCount(event) === 1) unhandled.push(error)
  }
  const rejection = capture('unhandledRejection')
  const exception = capture('uncaughtException')

  process.on('unhandledRejection', rejection)
  process.on('uncaughtException', exception)

  runner.begin()
  try {
    await configureSnapshots(file, options.update, options.vitestAlias)
    const results = await withCollection(async () => {
      for (let i = 0, n = options.setup.length; i < n; i++) {
        const path = options.setup[i]

        await within(() => runner.importEntry(path, !options.isolate), options.hookTimeout, `Setup file ${path}`)
      }

      await within(
        () => runner.importEntry(file, !options.isolate),
        options.hookTimeout,
        `Collection of ${file}`,
      )

      return runCollected(options)
    })

    api.vi.useRealTimers()
    await new Promise<void>((resolve) => realImmediate(resolve))

    for (let i = 0, n = unhandled.length; i < n; i++)
      results.push({ name: 'unhandled error', status: 'failed', errors: [errorText(unhandled[i])] })

    if (options.update && !results.some((test) => test.status === 'failed')) await saveSnapshots()

    return results
  } finally {
    process.off('unhandledRejection', rejection)
    process.off('uncaughtException', exception)
    api.vi.useRealTimers()

    if (options.isolate === false) runner.end()
  }
}

export async function createRuntime(
  options: WorkerOptions,
  request: Parameters<typeof createModuleLoader>[1],
  compile?: Parameters<typeof createModuleLoader>[2],
) {
  const teardown = await setupEnvironment(options, globalThis)
  let runner: ReturnType<typeof createModuleLoader> | undefined
  let alias: ReturnType<typeof registerHooks> | undefined

  try {
    const modules = createModuleLoader(options.root, request, compile)

    runner = modules

    if (options.vitestAlias && !options.vm) {
      alias = registerHooks({
        resolve(specifier, context, nextResolve) {
          // Dependencies externalized by Vite are loaded directly by Node.
          if (specifier === 'vitest') {
            return {
              url: new URL('../index.js', import.meta.url).href,
              format: 'module',
              shortCircuit: true,
            }
          }

          return nextResolve(specifier, context)
        },
      })
    }
    if (options.globals) {
      for (const [name, value] of Object.entries({
        test: api.test,
        it: api.it,
        describe: api.describe,
        suite: api.suite,
        beforeAll: api.beforeAll,
        beforeEach: api.beforeEach,
        afterAll: api.afterAll,
        afterEach: api.afterEach,
        onTestFinished: api.onTestFinished,
        expect: api.expect,
        assert: api.assert,
        vi: api.vi,
        vitest: api.vitest,
      })) {
        Object.defineProperty(globalThis, name, {
          value,
          writable: true,
          configurable: true,
        })
      }
    }

    return { run: (file: string) => runFile(file, modules, options), close }
  } catch (error) {
    await close()

    throw error
  }

  async function close() {
    try {
      teardown()
    } finally {
      try {
        await runner?.close()
      } finally {
        alias?.deregister()
      }
    }
  }
}

