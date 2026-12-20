import type { FetchResult } from 'vite/module-runner'
import type { ParentMessage, WorkerCommand, WorkerCompletion, WorkerOptions, WorkerPrewarm } from './protocol.js'
import type { TestResult } from './runner.js'
import { flushCompileCache, registerHooks } from 'node:module'
import { parentPort, workerData } from 'node:worker_threads'
import { preloadEnvironment, setupEnvironment } from './environment.js'
import * as api from './index.js'
import { createModuleLoader } from './modules.js'
import { errorText, runCollected, withCollection, within } from './runner.js'
import { configureSnapshots, saveSnapshots } from './snapshots.js'

if (!parentPort) throw new Error('Test worker requires a parent port')

const port = parentPort
let options!: WorkerOptions
let initialize: (value: WorkerOptions) => void
const initialized = new Promise<WorkerOptions>((resolve) => { initialize = resolve })
// Start loading the DOM library while the parent is still starting Vite.
const prewarm: WorkerPrewarm | undefined = workerData

if (prewarm) preloadEnvironment(prewarm.root, prewarm.environment)

let sequence = 0
const replies = new Map<
  number,
  { resolve(value: FetchResult | string): void; reject(error: Error): void }
>()
let receiveCommand: (command: WorkerCommand) => void

function nextCommand() {
  return new Promise<WorkerCommand>((resolve) => { receiveCommand = resolve })
}

port.on('message', (message: ParentMessage) => {
  if (message.kind === 'init') {
    initialize(message.options)

    return
  }
  if (message.kind !== 'response') {
    receiveCommand(message)

    return
  }

  const waiter = replies.get(message.sequence)

  if (!waiter) return

  replies.delete(message.sequence)

  if ('error' in message) waiter.reject(new Error(message.error))
  else waiter.resolve(message.value)
})

const realImmediate = globalThis.setImmediate

async function runFile(file: string, runner: ReturnType<typeof createModuleLoader>): Promise<TestResult[]> {
  const unhandled: unknown[] = []
  const capture = (event: 'unhandledRejection' | 'uncaughtException') => (error: unknown) => {
    if (process.listenerCount(event) === 1) unhandled.push(error)
  }
  const rejection = capture('unhandledRejection')
  const exception = capture('uncaughtException')

  process.on('unhandledRejection', rejection)
  process.on('uncaughtException', exception)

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

    if (options.update && results.every((test) => test.status !== 'failed')) await saveSnapshots()

    return results
  } finally {
    process.off('unhandledRejection', rejection)
    process.off('uncaughtException', exception)
    api.vi.useRealTimers()
  }
}

async function serve(): Promise<WorkerCompletion> {
  let command = nextCommand()

  options = await initialized
  const teardown = await setupEnvironment(options)
  let runner: ReturnType<typeof createModuleLoader> | undefined
  let alias: ReturnType<typeof registerHooks> | undefined

  try {
    const modules = createModuleLoader(
      options.root,
      (message) =>
        new Promise((resolve, reject) => {
          const id = sequence++

          replies.set(id, { resolve, reject })
          port.postMessage({ ...message, sequence: id })
        }),
    )

    runner = modules

    if (options.vitestAlias) {
      alias = registerHooks({
        resolve(specifier, context, nextResolve) {
          // Dependencies externalized by Vite are loaded directly by Node.
          if (specifier === 'vitest') {
            return {
              url: new URL('./index.js', import.meta.url).href,
              format: 'module',
              shortCircuit: true,
            }
          }

          return nextResolve(specifier, context)
        },
      })
    }
    if (options.globals) {
      for (const name of [
        'test',
        'it',
        'describe',
        'suite',
        'beforeAll',
        'beforeEach',
        'afterAll',
        'afterEach',
        'onTestFinished',
        'expect',
        'assert',
        'vi',
        'vitest',
      ] as const) {
        Object.defineProperty(globalThis, name, {
          value: api[name],
          writable: true,
          configurable: true,
        })
      }
    }

    while (true) {
      const request = await command

      if (request.kind === 'close') return { kind: 'closed' }

      let results: TestResult[]
      let reusable = !options.isolate

      try {
        results = await runFile(request.file, modules)
      } catch (error) {
        results = [{ name: 'file', status: 'failed', errors: [errorText(error)] }]
        reusable = false
      }

      const completion: WorkerCompletion = { kind: 'result', results, reusable }

      if (!reusable) return completion

      command = nextCommand()
      port.postMessage(completion)
    }
  } finally {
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

try {
  const completion = await serve()

  flushCompileCache()
  port.postMessage(completion)
} catch (error) {
  port.postMessage({ kind: 'error', error: errorText(error) })
} finally {
  port.close()
}
