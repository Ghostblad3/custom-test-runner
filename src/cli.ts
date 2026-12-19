#!/usr/bin/env node
import type { DevEnvironment, InlineConfig } from 'vite'
import type { FetchResult } from 'vite/module-runner'
import type { Environment, UserConfig } from './config.js'
import type { Response, WorkerCommand, WorkerCompletion, WorkerMessage, WorkerOptions } from './protocol.js'
import type { TestResult } from './runner.js'
import { glob, readFile, stat } from 'node:fs/promises'
import { enableCompileCache, getCompileCacheDir } from 'node:module'
import { availableParallelism } from 'node:os'
import { basename, isAbsolute, relative, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { parseArgs } from 'node:util'
import { Worker } from 'node:worker_threads'
import picomatch from 'picomatch'
import { createServer, loadConfigFromFile, mergeConfig } from 'vite'

const defaultInclude = ['**/*.{test,spec}.{js,jsx,ts,tsx,mjs,mts,cjs,cts}']
const defaultExclude = ['**/node_modules/**', '**/.git/**', '**/dist/**', '**/coverage/**']
const configNames = ['custom-test-runner.config', 'vite.config']
const extensions = ['ts', 'mts', 'cts', 'js', 'mjs', 'cjs']
const runtimeUrl = new URL('./index.js', import.meta.url)
const runtimePath = fileURLToPath(runtimeUrl).replaceAll('\\', '/')

async function exists(path: string) {
  try {
    return (await stat(path)).isFile()
  } catch (error) {
    if (error instanceof Error && 'code' in error && error.code === 'ENOENT') return false
    throw error
  }
}

async function loadConfig(root: string, explicit?: string): Promise<UserConfig> {
  if (explicit) {
    const config = await loadConfigFromFile(
      { command: 'serve', mode: 'test' },
      resolve(root, explicit),
      root,
    )
    if (!config) throw new Error(`Could not load config: ${explicit}`)
    return config.config
  }
  for (const name of configNames) {
    for (const extension of extensions) {
      const path = resolve(root, `${name}.${extension}`)
      if (await exists(path)) return loadConfig(root, path)
    }
  }
  return {}
}

function isEnvironment(value: unknown): value is Environment {
  return value === 'node' || value === 'jsdom' || value === 'happy-dom'
}

function positiveInt(value: unknown, name: string, fallback: number) {
  if (value === undefined) return fallback
  const parsed = Number(value)
  if (!Number.isSafeInteger(parsed) || parsed < 1)
    throw new Error(`${name} must be a positive integer`)
  return parsed
}

function errorText(error: unknown) {
  return error instanceof Error ? (error.stack ?? error.message) : String(error)
}

function createFileWorker(environment: DevEnvironment, options: WorkerOptions) {
  const cache = getCompileCacheDir()
  const worker = new Worker(new URL('./worker.js', import.meta.url), {
    workerData: options,
    env: cache ? { ...process.env, NODE_COMPILE_CACHE: cache } : undefined,
  })
  let pending: { resolve(value: WorkerCompletion): void; reject(error: Error): void } | undefined
  let failure: Error | undefined
  let closed = false
  function fail(error: Error) {
    failure = error
    pending?.reject(error)
    pending = undefined
  }
  function send(command: WorkerCommand) {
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
        } else if (options.vitestAlias && message.id.startsWith('file://') &&
          new URL(message.id).pathname.endsWith('.mjs')) {
          // Explicit file URLs can load generated bundles that need Node's native interop.
          value = { externalize: message.id, type: 'module' }
        } else {
          value = await environment.fetchModule(message.id, message.importer, message.options)
        }
        if ('file' in value && value.file?.replaceAll('\\', '/') === runtimePath) {
          value = { externalize: runtimeUrl.href, type: 'module' }
        } else if ('file' in value && value.file && /\.(?:cjs|cts)$/.test(value.file)) {
          value = { externalize: pathToFileURL(value.file).href, type: 'commonjs' }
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

async function main() {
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
  enableCompileCache()
  const cwd = resolve(values.root ?? process.cwd())
  const config = await loadConfig(cwd, values.config)
  const { test = {}, ...viteConfig } = config
  const isolate = test.isolate ?? true
  if (typeof isolate !== 'boolean') throw new TypeError('isolate must be a boolean')
  const vitestAlias = values['vitest-alias'] ?? test.vitestAlias ?? false
  const root = resolve(cwd, values.root ? '.' : (viteConfig.root ?? '.'))
  const mode = values.environment ?? test.environment ?? 'node'
  if (!isEnvironment(mode)) throw new Error(`Unsupported test environment: ${mode}`)
  const workers = positiveInt(
    values.maxWorkers ?? test.maxWorkers,
    'maxWorkers',
    Math.min(availableParallelism(), 8),
  )
  const testTimeout = positiveInt(test.testTimeout, 'testTimeout', 5000)
  const hookTimeout = positiveInt(test.hookTimeout, 'hookTimeout', 10000)
  if (values.testNamePattern !== undefined) new RegExp(values.testNamePattern)
  const filters = positionals[0] === 'run' ? positionals.slice(1) : positionals
  const exclude = picomatch([...defaultExclude, ...(test.exclude ?? [])], { dot: true })
  const files: string[] = []
  for await (const path of glob(test.include ?? defaultInclude, {
    cwd: root,
    exclude: (entry) =>
      exclude(`${entry.replaceAll('\\', '/')}/`) || exclude(entry.replaceAll('\\', '/')),
  })) {
    const normalized = path.replaceAll('\\', '/')
    if (
      !exclude(normalized) &&
      (!filters.length ||
        filters.some((filter) => normalized.includes(filter.replaceAll('\\', '/'))))
    ) {
      files.push(resolve(root, path))
    }
  }
  files.sort()
  if (!files.length) throw new Error(`No test files found in ${root}`)
  const setup = [test.setupFiles ?? []]
    .flat()
    .map((path) => (isAbsolute(path) ? path : resolve(root, path)))

  const overrides: InlineConfig = {
    root,
    mode: 'test',
    configFile: false,
    appType: 'custom',
    server: { middlewareMode: true, hmr: false, watch: null, ws: false },
    optimizeDeps: { noDiscovery: true, include: [] },
    ssr: { noExternal: test.server?.deps?.inline },
    resolve: vitestAlias ? { alias: [{ find: /^vitest$/, replacement: runtimePath }] } : undefined,
    plugins: vitestAlias
      ? [{
          name: 'custom-test-runner:node-conditions',
          configEnvironment(name, { resolve }) {
            if (name !== 'ssr') return
            const conditions = resolve?.conditions
            const externalConditions = resolve?.externalConditions
            return {
              resolve: {
                conditions: conditions && !conditions.includes('node') ? ['node'] : undefined,
                externalConditions: externalConditions && !externalConditions.includes('node') ? ['node'] : undefined,
              },
            }
          },
        }]
      : [],
  }
  const server = await createServer(mergeConfig(viteConfig, overrides))
  const results: TestResult[][] = []
  try {
    const environment = server.environments.ssr
    if (!environment) throw new Error('Vite SSR environment is required')
    let next = 0
    const pool = Array.from({ length: Math.min(workers, files.length) }, async () => {
      let worker: ReturnType<typeof createFileWorker> | undefined
      async function closeWorker() {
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
            const fileEnvironment = override ?? mode
            if (worker && worker.environment !== fileEnvironment) await closeWorker()
            worker ??= createFileWorker(environment, {
              root,
              environment: fileEnvironment,
              environmentOptions: test.environmentOptions,
              setup,
              globals: test.globals ?? false,
              restoreMocks: test.restoreMocks ?? false,
              clearMocks: test.clearMocks ?? false,
              vitestAlias,
              isolate,
              update: values.update ?? false,
              name: values.testNamePattern,
              testTimeout,
              hookTimeout,
            })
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
  } finally {
    await server.close()
  }
  const counts = { passed: 0, failed: 0, skipped: 0, todo: 0 }
  for (const [index, cases] of results.entries()) {
    for (const result of cases) {
      counts[result.status]++
      const line = `${result.status} ${relative(root, files[index]).replaceAll('\\', '/')} > ${result.name}\n`
      if (result.errors) process.stderr.write(`${line}${result.errors.join('\n')}\n`)
      else process.stdout.write(line)
    }
  }
  process.stdout.write(
    `${counts.passed} passed, ${counts.failed} failed, ${counts.skipped} skipped, ${counts.todo} todo\n`,
  )
  if (counts.failed) process.exitCode = 1
}

main().catch((error: unknown) => {
  process.stderr.write(`${errorText(error)}\n`)
  process.exitCode = 1
})
