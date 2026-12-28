import type { FetchResult, ModuleEvaluator, ModuleRunnerTransport } from 'vite/module-runner'
import type { ResolveMessage } from './protocol.js'
import { resolveKey } from './resolve-key.js'
import type { MockEntry } from './vi.js'
import { builtinModules, createRequire } from 'node:module'
import { dirname, isAbsolute, resolve as resolvePath } from 'node:path'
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
// Vite's module wrapper also passes `require`: transformed JSX in a file without ESM syntax calls it.
const requireDeclaration = /\b(?:const|let|var|function|class)\s+require\b/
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
  // createRequire costs more than a small module's evaluation. Files re-evaluate shared modules with the same
  // importer path, so the require function for a path is reused.
  const requires = new Map<string, ReturnType<typeof createRequire>>()
  const requireFor = (file: string) => {
    let value = requires.get(file)

    if (!value) requires.set(file, (value = createRequire(file)))

    return value
  }
  const registry = new Map<string, MockEntry>()
  const manualPaths = new WeakMap<MockEntry, string>()
  const resolution = new Map<string, Promise<string>>()
  const pending: (() => Promise<void>)[] = []
  let flushing: Promise<void> | undefined
  let mockedInFile = false
  let baseline = new Set<string>()
  const normalize = (id: string) => (id.startsWith('file://') ? fileURLToPath(id) : id)
  const resolve: Resolve = (id, from) => {
    const importer = normalize(from)
    const key = resolveKey(id, importer)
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

  // Vitest accepts a mock for a path that does not exist, so an unresolved path keys by its own location.
  async function mockKey(id: string, importer: string): Promise<string> {
    try {
      return await resolve(id, importer)
    } catch (error) {
      if (!id.startsWith('.')) throw error

      return resolvePath(dirname(normalize(importer)), id)
    }
  }

  async function substitute<T>(id: string, importer: string, real: () => Promise<T>) {
    if (pending.length || flushing) await flush()
    if (!registry.size || id === 'custom-test-runner') return real()

    const entry = registry.get(await mockKey(id, importer))

    if (!entry) return real()

    const mock = await evaluate(entry, () => real() as Promise<Module>)

    if (typeof mock !== 'object' || mock === null)
      throw new TypeError(`Mock for ${id} must return an object`)

    return mock as T
  }

  const clearEvaluation = (module: { promise?: unknown; exports?: unknown; evaluated: boolean; imports: Set<unknown>; importers: Set<unknown> }) => {
    module.promise = undefined
    module.exports = undefined
    module.evaluated = false
    module.imports.clear()
    module.importers.clear()
  }

  // EXPERIMENT (CTR_WORKER_STATS=1): module evaluations and compiled code size per worker, printed on exit.
  const evalStats = process.env.CTR_WORKER_STATS ? { evals: 0, bytes: 0, ids: new Map<string, number>() } : undefined

  const evaluator: ModuleEvaluator = {
    startOffset: base.startOffset,
    runExternalModule: (file) => import(file),
    async runInlinedModule(context, code, module) {
      if (evalStats) { evalStats.evals++; evalStats.bytes += code.length; evalStats.ids.set(module.id, (evalStats.ids.get(module.id) ?? 0) + 1) }
      const staticImport = context[ssrImportKey]
      const dynamicImport = context[ssrDynamicImportKey]
      const importer = module.file || module.id

      contexts.set(normalize(importer), dynamicImport)
      // Vite's default evaluator seals the namespace, which prevents spying on live exports.
      // A module that declares its own `require` keeps it; the wrapper's parameter would clash with it.
      // The literal check is a cheap precondition: the regex can only match when the source contains `require`.
      const withRequire = !code.includes('require') || !requireDeclaration.test(code)
      const execute = compile
        ? compile(module.id, code, withRequire ? `${signature},require` : signature)
        : new AsyncFunction(...parameters, ...(withRequire ? ['require'] : []), `"use strict";\n${code}`)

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
        ...(withRequire ? [requireFor(normalize(importer.startsWith('\0') ? import.meta.url : importer))] : []),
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
      mockedInFile = true
      commonjs.register(id, normalize(importer), entry)
      pending.push(async () => {
        const key = await mockKey(id, importer)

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
      const key = await mockKey(id, importer)
      const entry = registry.get(key) ?? {}

      registerEsm(id, key, entry)

      return evaluate(entry, () => original<Module>(id, importer)) as Promise<T>
    },
    reset() {
      // Reset evaluation state without discarding Vite's transforms and source maps.
      // forEach on a Map does not allocate an iterator object per reset, and clearEvaluation is created once.
      runner.evaluatedModules.idToModuleMap.forEach(clearEvaluation)
    },
  })

  return {
    /** Marks the start of a test file so its mocks can be told apart from earlier files. */
    begin() {
      mockedInFile = false
      baseline = new Set(runner.evaluatedModules.idToModuleMap.keys())
    },
    /**
     * Ends a test file in a reused worker. Mock registrations do not outlive the file, and modules
     * first evaluated while the file mocked something are evicted so the next file gets real modules.
     * Modules loaded before the file, and files that mock nothing, keep their shared state.
     */
    end() {
      if (!mockedInFile) return

      for (const [id, module] of runner.evaluatedModules.idToModuleMap) {
        if (!baseline.has(id)) runner.evaluatedModules.invalidateModule(module)
      }
      registry.clear()
      pending.length = 0
      commonjs.reset()
      mockedInFile = false
    },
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
      if (evalStats) console.error(`[ctr-eval-stats] evals=${evalStats.evals} uniqueIds=${evalStats.ids.size} bytes=${evalStats.bytes} top=${JSON.stringify([...evalStats.ids].sort((a, b) => b[1] - a[1]).slice(0, 6))}`)
      commonjs.close()
      await runner.close()
    },
  }
}
