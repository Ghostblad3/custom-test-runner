import type { DevEnvironment } from 'vite'
import type { FetchResult } from 'vite/module-runner'
import type { Response, WorkerCommand, WorkerCompletion, WorkerMessage, WorkerOptions } from '../protocol.js'
import type { PrewarmedWorker } from './prewarm.js'
import { pathToFileURL } from 'node:url'
import { fileURLToPath } from 'node:url'
import { Worker } from 'node:worker_threads'
import { spawnWorker } from './prewarm.js'
import { errorText } from './config.js'

const runtimeUrl = new URL('../index.js', import.meta.url)
const runtimePath = fileURLToPath(runtimeUrl).replaceAll('\\', '/')

/** Creates a worker that runs test files and relays Vite module requests to the parent. */
export function createFileWorker(
  environment: DevEnvironment,
  options: WorkerOptions,
  rewriteHoists: (code: string, id: string) => string,
  prewarmed?: PrewarmedWorker,
) {
  const external = environment.config.resolve.external
  const worker = options.isolate === 'vm' ? spawnWorker(undefined, true) : prewarmed?.take() ?? spawnWorker()
  let pending: { resolve(value: WorkerCompletion): void; reject(error: Error): void } | undefined
  let failure: Error | undefined
  let closed = false

  function fail(error: Error): void {
    failure = error
    pending?.reject(error)
    pending = undefined
  }

  function send(command: WorkerCommand): Promise<WorkerCompletion> {
    if (failure) return Promise.reject(failure)
    if (pending) throw new Error('Test worker already has a pending request')

    return new Promise<WorkerCompletion>((resolve, reject) => {
      pending = { resolve, reject }
      worker.postMessage(command)
    })
  }

  worker.on('message', async (message: WorkerMessage) => {
    if (message.kind === 'error') {
      fail(new Error(message.error))

      return
    }
    if (message.kind === 'result' || message.kind === 'closed') {
      closed = message.kind === 'closed' || !message.reusable
      const request = pending

      pending = undefined
      request?.resolve(message)

      return
    }

    let response: Response

    try {
      let value: FetchResult | string | undefined

      if (message.kind === 'fetch') {
        if (message.id === 'custom-test-runner' || (options.vitestAlias && message.id === 'vitest')) {
          value = { externalize: runtimeUrl.href, type: 'module' }
        } else if (message.id.startsWith('file://') && (
          (Array.isArray(external) && external.includes(message.id)) ||
          (options.vitestAlias && new URL(message.id).pathname.endsWith('.mjs'))
        )) {
          // Explicit native entry points do not need an SSR transform.
          value = { externalize: message.id, type: 'module' }
        } else {
          value = await environment.fetchModule(message.id, message.importer, message.options)
        }
        if ('file' in value && value.file?.replaceAll('\\', '/') === runtimePath) {
          value = { externalize: runtimeUrl.href, type: 'module' }
        } else if ('file' in value && value.file && /\.(?:cjs|cts)$/.test(value.file)) {
          value = { externalize: pathToFileURL(value.file).href, type: 'commonjs' }
        } else if ('code' in value && value.code != null) {
          const code = rewriteHoists(value.code, value.id)

          if (code !== value.code) value = { ...value, code }
        }
      } else {
        value = (await environment.pluginContainer.resolveId(message.id, message.importer))?.id
      }
      if (value === undefined && message.kind === 'resolve') {
        throw new Error(`Cannot resolve "${message.id}" from "${message.importer}"`)
      }
      if (value === undefined) throw new Error(`Cannot load "${message.id}"`)

      response = { kind: 'response', sequence: message.sequence, value }
    } catch (error) {
      response = { kind: 'response', sequence: message.sequence, error: errorText(error) }
    }

    if (!closed && !failure) worker.postMessage(response)
  })
  worker.postMessage({ kind: 'init', options })
  worker.on('error', fail)
  worker.on('exit', (code) => {
    if (!closed && !failure) fail(new Error(`Test worker exited before completing its request (${code})`))
  })

  return {
    environment: options.environment,
    async run(file: string) {
      const result = await send({ kind: 'run', file })

      if (result.kind !== 'result') throw new Error(`Worker closed before reporting tests: ${file}`)

      return result
    },
    async close() {
      try {
        if (!failure && !closed) await send({ kind: 'close' })
      } finally {
        await worker.terminate()
      }
    },
  }
}
