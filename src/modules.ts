import type { FetchResult, ModuleEvaluator, ModuleRunnerTransport } from 'vite/module-runner'
import type { ResolveMessage } from './protocol.js'
import type { MockEntry } from './vi.js'
import { builtinModules, createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import {
  ESModulesEvaluator,
  ModuleRunner,
  createNodeImportMeta,
  normalizeModuleId,
  ssrDynamicImportKey,
  ssrExportAllKey,
  ssrExportNameKey,
  ssrImportMetaKey,
  ssrImportKey,
  ssrModuleExportsKey,
} from 'vite/module-runner'
import { createCommonJsMocks } from './commonjs-mocks.js'
import { createManualMockFinder } from './manual-mocks.js'
import { attachModuleMocks, automock } from './vi.js'

type Module = Record<string, unknown>
type Resolve = (id: string, importer: string) => Promise<string>
type DynamicImport = (id: string) => Promise<Module>

const AsyncFunction: FunctionConstructor = Object.getPrototypeOf(async () => {}).constructor
const parameters = [ssrImportKey, ssrDynamicImportKey, ssrModuleExportsKey, ssrExportAllKey, ssrExportNameKey, ssrImportMetaKey]
const signature = parameters.join(',')

export function createModuleLoader(
  root: string,
  request: (
    message:
      | Omit<ResolveMessage, 'sequence'>
      | {
          kind: 'fetch'
          id: string
          importer?: string
          options?: unknown
        },
  ) => Promise<FetchResult | string>,
  compile?: (id: string, code: string, signature: string) => (...args: unknown[]) => Promise<void>,
) {
  const base = new ESModulesEvaluator()
  const require = createRequire(import.meta.url)
  const findMock = createManualMockFinder()
  const commonjs = createCommonJsMocks(root, findMock)
  const contexts = new Map<string, DynamicImport>()
  const registry = new Map<string, MockEntry>()
  const manualPaths = new WeakMap<MockEntry, string>()
  const resolution = new Map<string, Promise<string>>()
  const pending: (() => Promise<void>)[] = []
  let flushing: Promise<void> | undefined
  const normalize = (id: string) => (id.startsWith('file://') ? fileURLToPath(id) : id)
  const resolve: Resolve = (id, from) => {
    const importer = normalize(from)
    const key = `${importer}\0${id}`
    let result = resolution.get(key)

    if (!result) {
      result = request({ kind: 'resolve', id, importer }).then((path) => {
        if (typeof path !== 'string') throw new Error(`Unexpected resolution for ${id}`)

        return normalize(path)
      })
      resolution.set(key, result)
    }

    return result
  }

  async function flush() {
    if (flushing) await flushing
    if (!pending.length) return

    flushing = (async () => {
      while (pending.length) await pending.shift()?.()
    })()

    try {
      await flushing
    } finally {
      flushing = undefined
    }
  }

  function original<T>(id: string, importer: string): Promise<T> {
    const dynamicImport = contexts.get(normalize(importer))

    if (!dynamicImport) throw new Error(`No module context for ${importer}`)

    return dynamicImport(id) as Promise<T>
  }

  function evaluate(entry: MockEntry, load: () => Promise<Module>) {
    return (entry.result ??= Promise.resolve().then(async () => {
      if (entry.factory) return entry.factory(load)

      const manual = manualPaths.get(entry)

      if (manual) return runner.import(manual)

      return automock(await load(), entry.spy ?? false)
    }))
  }

  function registerEsm(id: string, key: string, entry: MockEntry) {
    if (!entry.factory && !entry.spy) {
      const manual = findMock(root, id, key)

      if (manual) manualPaths.set(entry, manual)
    }

    registry.set(key, entry)
  }

  async function substitute<T>(id: string, importer: string, real: () => Promise<T>) {
    if (pending.length || flushing) await flush()
    if (!registry.size || id === 'custom-test-runner') return real()

    const entry = registry.get(await resolve(id, importer))

    if (!entry) return real()

    const mock = await evaluate(entry, () => real() as Promise<Module>)

    if (typeof mock !== 'object' || mock === null)
      throw new TypeError(`Mock for ${id} must return an object`)

    return mock as T
  }

  const evaluator: ModuleEvaluator = {
    startOffset: base.startOffset,
    runExternalModule: (file) => import(file),
    async runInlinedModule(context, code, module) {
      const staticImport = context[ssrImportKey]
      const dynamicImport = context[ssrDynamicImportKey]
      const importer = module.file || module.id

      contexts.set(normalize(importer), dynamicImport)
      // Vite's default evaluator seals the namespace, which prevents spying on live exports.
      const execute = compile
        ? compile(module.id, code, signature)
        : new AsyncFunction(...parameters, `"use strict";\n${code}`)

      await execute(
        (id: string, metadata: Parameters<typeof staticImport>[1]) =>
          pending.length || flushing || registry.size
            ? substitute(id, importer, () => staticImport(id, metadata))
            : staticImport(id, metadata),
        (id: string, options: Parameters<typeof dynamicImport>[1]) =>
          pending.length || flushing || registry.size
            ? substitute(id, importer, () => dynamicImport(id, options))
            : dynamicImport(id, options),
        context[ssrModuleExportsKey],
        context[ssrExportAllKey],
        context[ssrExportNameKey],
        context[ssrImportMetaKey],
      )
    },
  }
  const transport: ModuleRunnerTransport = {
    async invoke(payload) {
      if (payload.type !== 'custom' || payload.event !== 'vite:invoke')
        throw new Error('Unexpected Vite transport payload')

      const { name, data } = payload.data

      if (name === 'getBuiltins') {
        return { result: [...builtinModules, { type: 'RegExp', source: '^node:', flags: '' }] }
      }
      if (name === 'fetchModule') {
        const [id, importer, options] = data

        return { result: await request({ kind: 'fetch', id, importer, options }) }
      }

      throw new Error(`Unknown Vite transport method: ${name}`)
    },
  }
  const runner = new ModuleRunner(
    { transport, hmr: false, createImportMeta: createNodeImportMeta },
    evaluator,
  )

  attachModuleMocks({
    register(id, importer, entry) {
      commonjs.register(id, normalize(importer), entry)
      pending.push(async () => {
        const key = await resolve(id, importer)

        if (entry) registerEsm(id, key, entry)
        else registry.delete(key)
      })
    },
    actual: original,
    requireActual(id, importer) {
      return commonjs.actual(id, normalize(importer))
    },
    async mocked<T>(id: string, importer: string): Promise<T> {
      await flush()
      const key = await resolve(id, importer)
      const entry = registry.get(key) ?? {}

      registerEsm(id, key, entry)

      return evaluate(entry, () => original<Module>(id, importer)) as Promise<T>
    },
    reset() {
      // Reset evaluation state without discarding Vite's transforms and source maps.
      for (const module of runner.evaluatedModules.idToModuleMap.values()) {
        module.promise = undefined
        module.exports = undefined
        module.evaluated = false
        module.imports.clear()
        module.importers.clear()
      }
    },
  })

  return {
    async importEntry(path: string, refresh: boolean) {
      if (refresh) {
        if (/\.(?:cjs|cts)$/.test(path)) {
          const entry = require.resolve(path)

          delete require.cache[entry]
          require(entry)

          return
        }

        for (const module of runner.evaluatedModules.getModulesByFile(normalizeModuleId(path)) ?? []) {
          runner.evaluatedModules.invalidateModule(module)
        }
      }

      await runner.import(path)
    },
    async close() {
      commonjs.close()
      await runner.close()
    },
  }
}
