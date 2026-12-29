import { type MockEntry, automock } from '../vi.js'
import { randomUUID } from 'node:crypto'
import { createRequire, isBuiltin, registerHooks } from 'node:module'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { types } from 'node:util'

const factoryKey = 'custom-test-runner.require-mock'
const factorySymbol = Symbol.for(factoryKey)
export const virtualModules = Symbol.for('custom-test-runner.require-modules')
const runtime = createRequire(import.meta.url)

function asUrl(id: string) {
  return isBuiltin(id) ? `node:${id.replace(/^node:/, '')}` : pathToFileURL(id).href
}

interface Rule {
  path: string
  id: string
  original: string
  entry: MockEntry
  registration: string
}

export function createCommonJsMocks(
  root: string,
  findManualMock: (root: string, id: string, actual: string, native?: boolean) => string | undefined,
) {
  const rules = new Map<string, Rule>()
  const virtual = new Map<string, Rule>()
  const bypass = new Set<string>()
  let hook: ReturnType<typeof registerHooks> | undefined
  let namespace: string | undefined
  let next = 0
  let resolving = false

  // Specifiers are resolved again for every vi.mock call, and test setup files repeat the same calls in every file a
  // worker runs. Node's resolver (package.json reads, exports matching, stats) dominated that cost, so memoize it per importer.
  const resolvedPaths = new Map<string, string>()
  const unresolvedPaths = new Map<string, unknown>()

  function resolveOriginal(importer: string, id: string) {
    // Node resolves from the importer's directory, so files in one directory share cache entries.
    const directory = dirname(importer.startsWith('file:') ? fileURLToPath(importer) : importer)
    const key = `${directory}\0${id}`
    const cached = resolvedPaths.get(key)

    if (cached !== undefined) return cached

    const failure = unresolvedPaths.get(key)

    if (failure !== undefined) throw failure

    resolving = true

    try {
      const path = createRequire(importer).resolve(id)

      resolvedPaths.set(key, path)
      return path
    } catch (error) {
      // Failed lookups are as costly as successful ones (Node's resolver rereads package.json and stats each path) and
      // register() retries the same unresolvable mock in every file. Cache only the misses register() treats as
      // "not a CommonJS module".
      if (
        types.isNativeError(error) &&
        'code' in error &&
        (error.code === 'MODULE_NOT_FOUND' || error.code === 'ERR_PACKAGE_PATH_NOT_EXPORTED')
      )
        unresolvedPaths.set(key, error)
      throw error
    } finally {
      resolving = false
    }
  }

  function actual(id: string, importer: string): unknown {
    const require = createRequire(importer)
    const path = resolveOriginal(importer, id)
    const url = asUrl(path)
    const rule = rules.get(url)

    if (!rule) return require(path)

    const cached = runtime.cache[rule.path]

    delete runtime.cache[rule.path]
    bypass.add(url)

    try {
      return require(path)
    } finally {
      bypass.delete(url)
      delete runtime.cache[path]

      if (cached) runtime.cache[rule.path] = cached
    }
  }

  function evaluate(url: string) {
    const rule = virtual.get(url)

    if (!rule) throw new Error(`Unknown CommonJS mock: ${url}`)

    const { entry, original, registration } = rule
    const loadOriginal = () => actual(original, registration)

    if (entry.factory) {
      const result = entry.factory(() => {
        throw new Error('Use vi.requireActual() inside a CommonJS mock factory')
      })

      if (types.isPromise(result)) {
        result.catch(() => {})

        throw new TypeError('CommonJS mock factories must be synchronous; use import() for async factories')
      }

      return result
    }

    const manual = !entry.spy && findManualMock(root, rule.id, original, true)

    return manual ? createRequire(registration)(manual) : automock(loadOriginal(), entry.spy ?? false)
  }

  function install() {
    if (hook) return

    Object.defineProperty(globalThis, factorySymbol, { configurable: true, value: evaluate })
    Object.defineProperty(globalThis, virtualModules, {
      configurable: true,
      value: (url: string) => (virtual.has(url) ? () => evaluate(url) : undefined),
    })
    hook = registerHooks({
      resolve(specifier, context, nextResolve) {
        const result = nextResolve(specifier, context)

        if (resolving || !context.conditions.includes('require') || bypass.has(result.url)) return result

        const rule = rules.get(result.url)

        if (!rule) return result

        return { url: pathToFileURL(rule.path).href, format: 'commonjs', shortCircuit: true }
      },
      load(url, context, nextLoad) {
        if (!virtual.has(url)) return nextLoad(url, context)

        return {
          format: 'commonjs',
          shortCircuit: true,
          source: `module.exports = globalThis[Symbol.for(${JSON.stringify(factoryKey)})](${JSON.stringify(url)})`,
        }
      },
    })
  }

  return {
    register(id: string, importer: string, entry?: MockEntry) {
      let original: string

      try {
        original = resolveOriginal(importer, id)
      } catch (error) {
        // Vite can resolve inputs (such as aliases) that Node's require() cannot.
        // A subpath the package does not export for require() is still reachable as an ES module.
        if (
          types.isNativeError(error) &&
          'code' in error &&
          (error.code === 'MODULE_NOT_FOUND' || error.code === 'ERR_PACKAGE_PATH_NOT_EXPORTED')
        )
          return

        throw error
      }

      const url = asUrl(original)
      const previous = rules.get(url)

      if (previous) {
        delete runtime.cache[previous.path]
        virtual.delete(pathToFileURL(previous.path).href)
        rules.delete(url)
      }
      if (!entry) return
      if (url.startsWith('file://')) delete runtime.cache[fileURLToPath(url)]

      namespace ??= randomUUID()
      const path = resolve(root, `.custom-test-runner-mock-${namespace}-${++next}.cjs`)
      const rule = { path, id, original, registration: importer, entry }

      rules.set(url, rule)
      virtual.set(pathToFileURL(path).href, rule)
      install()
    },
    actual,
    reset() {
      for (const rule of rules.values()) {
        delete runtime.cache[rule.path]
        delete runtime.cache[rule.original]
      }
      rules.clear()
      virtual.clear()
    },
    close() {
      for (const rule of rules.values()) delete runtime.cache[rule.path]

      hook?.deregister()

      if (hook) {
        Reflect.deleteProperty(globalThis, factorySymbol)
        Reflect.deleteProperty(globalThis, virtualModules)
      }
    },
  }
}
