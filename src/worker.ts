import type { FetchResult } from 'vite/module-runner'
import type { ParentMessage, WorkerCommand, WorkerCompletion, WorkerOptions, WorkerPrewarm } from './protocol.js'
import type { createRuntime } from './file-runtime.js'
import { flushCompileCache } from 'node:module'
import { parentPort, workerData } from 'node:worker_threads'
import { preloadEnvironment } from './environment.js'
import { errorText } from './runner.js'

if (!parentPort) throw new Error('Test worker requires a parent port')

const port = parentPort
let initialize: (value: WorkerOptions) => void
const initialized = new Promise<WorkerOptions>((resolve) => { initialize = resolve })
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

const request: Parameters<typeof createRuntime>[1] = (message) =>
  new Promise((resolve, reject) => {
    const id = sequence++

    replies.set(id, { resolve, reject })
    port.postMessage({ ...message, sequence: id })
  })

async function serve(): Promise<WorkerCompletion> {
  let command = nextCommand()
  const options = await initialized
  const vm = options.isolate === 'vm' ? await import('./vm.js') : undefined
  const runtime = vm ? undefined : await (await import('./file-runtime.js')).createRuntime(options, request)

  try {
    while (true) {
      const task = await command

      if (task.kind === 'close') return { kind: 'closed' }

      let completion: WorkerCompletion

      try {
        const results = runtime
          ? await runtime.run(task.file)
          : await vm!.runIsolated(task.file, options, request)

        const reusable = options.isolate === false || (vm !== undefined && !results.some(test => test.status === 'failed'))

        completion = { kind: 'result', results, reusable }
      } catch (error) {
        return { kind: 'result', results: [{ name: 'file', status: 'failed', errors: [errorText(error)] }], reusable: false }
      }

      if (!completion.reusable) return completion

      command = nextCommand()
      port.postMessage(completion)
    }
  } finally {
    await runtime?.close()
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
