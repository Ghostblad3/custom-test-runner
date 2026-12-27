import type { createRuntime } from './file-runtime.js'
import type { WorkerOptions } from './protocol.js'
import { AsyncLocalStorage } from 'node:async_hooks'
import { readFileSync } from 'node:fs'
import { Module as CommonJsModule, createRequire, findPackageJSON, isBuiltin } from 'node:module'
import { basename, dirname, extname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { types } from 'node:util'
import { constants, createContext, Script, SyntheticModule, type Module } from 'node:vm'
import * as environment from './environment.js'
import { virtualModules } from './commonjs-mocks.js'
import { compileModule } from './vm-compiler.js'
import * as vite from 'vite/module-runner'

type Namespace = Record<string, unknown>

interface EsmEntry {
  namespace: Namespace
  // `started` once the body runs and defines its exports; before that a partial namespace is empty.
  started: boolean
  evaluating: boolean
  evaluation?: Promise<void>
}

const runtime = new URL('./file-runtime.js', import.meta.url).href
const api = new URL('./index.js', import.meta.url).href
const dom = new URL('./environment.js', import.meta.url).href
const viteRunner = import.meta.resolve('vite/module-runner')
const rolldownUtils = import.meta.resolve('rolldown/utils')
const hostRequire = createRequire(import.meta.url)
// Keep compilation artifacts, never namespaces or evaluated user exports.
const scripts = new Map<string, Script>()
const importer = new AsyncLocalStorage<(id: string, parent: string) => Promise<Module>>()
// Vite's SSR wrapper: the transformed module calls these names, which the registry supplies.
const signature = [
  vite.ssrImportKey,
  vite.ssrDynamicImportKey,
  vite.ssrModuleExportsKey,
  vite.ssrExportAllKey,
  vite.ssrExportNameKey,
  vite.ssrImportMetaKey,
].join(',')

function commonJsScript(filename: string, domBundle: WorkerOptions['domBundle'], code?: string) {
  let script = code === undefined ? scripts.get(filename) : undefined

  if (!script) {
    const source = (code ?? readFileSync(filename, 'utf8')).replace(/^#![^\n]*/, '')
    const url = pathToFileURL(filename).href

    script = new Script(`(function(exports, require, module, __filename, __dirname) {${source}\n})`, {
      filename,
      importModuleDynamically(id) {
        const load = importer.getStore()

        if (!load) throw new Error(`Import outside an active test file: ${id}`)

        return load(id, url)
      },
    })

    if (code === undefined && (filename === domBundle || url.includes('/node_modules/'))) scripts.set(filename, script)
  }

  return script
}

function isEsm(filename: string, url: string): boolean {
  if (filename.endsWith('.mjs')) return true
  if (!filename.endsWith('.js')) return false

  // With no package.json above the file, findPackageJSON returns the file itself, which is not JSON.
  const manifest = findPackageJSON(url)

  return !!manifest && basename(manifest) === 'package.json' && JSON.parse(readFileSync(manifest, 'utf8')).type === 'module'
}

function namespaceOf(value: unknown, defaultExport: unknown = value): Namespace {
  const namespace: Namespace = Object.create(null)

  for (const key of Object.keys(Object(value))) namespace[key] = Reflect.get(Object(value), key)

  namespace.default = defaultExport

  return namespace
}

function exportAll(target: Namespace, source: Namespace) {
  for (const key of Object.keys(source)) {
    if (key === 'default' || key in target) continue

    Object.defineProperty(target, key, { enumerable: true, configurable: true, get: () => source[key] })
  }
}

function createRegistry(options: WorkerOptions) {
  const context = createContext(constants.DONT_CONTEXTIFY)
  // ESM entries are plain namespace objects. A SourceTextModule would pin its context for the life of the process.
  const entries = new Map<string, EsmEntry>()
  const values = new Map<string, Namespace>()
  const loads = new Map<string, Promise<Module>>()
  const cache: NodeJS.Dict<NodeJS.Module> = Object.create(null)

  for (const name of Object.getOwnPropertyNames(globalThis)) {
    if (name in context) continue

    const descriptor = Object.getOwnPropertyDescriptor(globalThis, name)!

    // Host getters such as `crypto` check that `this` is the real global object, not the context.
    if (descriptor.get) {
      const get = descriptor.get

      descriptor.get = () => Reflect.apply(get, globalThis, [])
    }
    if (descriptor.set) {
      descriptor.set = value => {
        Object.defineProperty(context, name, { value, writable: true, configurable: true })
      }
    }

    Object.defineProperty(context, name, descriptor)
  }

  context.global = context
  context.console = console
  context.TextEncoder = class extends TextEncoder {
    override encode(input?: string) {
      return new context.Uint8Array(super.encode(input))
    }
  }

  const util = { ...hostRequire('node:util'), TextEncoder: context.TextEncoder }

  context.structuredClone = (value: unknown, options?: StructuredSerializeOptions) => {
    const clone = structuredClone(value, options)

    if (clone instanceof Error) {
      const type = Object.getPrototypeOf(clone).constructor.name

      Object.setPrototypeOf(clone, context[type].prototype)
    }

    return clone
  }

  function execute(mod: NodeJS.Module, script: Script, filename: string) {
    const wrapper = script.runInContext(context)

    wrapper.call(mod.exports, mod.exports, mod.require, mod, filename, dirname(filename))
  }

  function loadJavaScript(mod: NodeJS.Module, filename: string) {
    if (options.vmNative && isEsm(filename, pathToFileURL(filename).href)) mod.exports = hostRequire(filename)
    else execute(mod, commonJsScript(filename, options.domBundle), filename)
  }

  const extensions: NodeJS.RequireExtensions = {
    '.js': loadJavaScript,
    '.json': (mod, filename) => { mod.exports = context.JSON.parse(readFileSync(filename, 'utf8')) },
    '.node': (mod, filename) => {
      if (!options.vmNative) throw new Error(`Native addons require isolate: true or test.vmNative: ${filename}`)

      mod.exports = hostRequire(filename)
    },
  }

  class LocalModule extends CommonJsModule {
    static createRequire = localRequire

    _compile(code: string, filename: string) {
      execute(this, commonJsScript(filename, options.domBundle, code), filename)
    }
  }

  function localRequire(parent: string | URL): NodeJS.Require {
    const native = createRequire(parent)
    const require = (id: string): unknown => {
      if (id === 'custom-test-runner' || (options.vitestAlias && id === 'vitest')) return entries.get(api)!.namespace

      const filename = native.resolve(id)

      if (filename === 'node:module' || filename === 'module') return LocalModule
      if (filename === 'node:util' || filename === 'util') return util
      if (isBuiltin(filename)) return native(filename)
      if (cache[filename]) return cache[filename].exports

      const mod = new LocalModule(filename)
      const url = pathToFileURL(filename).href
      const loader = extensions[extname(filename)] ?? extensions['.js']

      mod.filename = filename
      mod.exports = new context.Object()
      mod.require = localRequire(filename)
      cache[filename] = mod

      try {
        const mock = Reflect.get(context, virtualModules)?.(url)

        if (mock) mod.exports = mock()
        else loader(mod, filename)

        mod.loaded = true

        return mod.exports
      } catch (error) {
        delete cache[filename]

        throw error
      }
    }

    return Object.assign(require, native, { cache, extensions })
  }

  function resolve(id: string, parent: string) {
    if (id === 'custom-test-runner' || (options.vitestAlias && id === 'vitest')) return api

    return import.meta.resolve(id, parent)
  }

  // Built-ins, host bundles and CommonJS. Returns undefined for ESM, which is evaluated in the context.
  function valueNamespace(url: string): Namespace | undefined {
    if (url === viteRunner) return namespaceOf(vite)
    if (url === rolldownUtils) return namespaceOf(hostRequire('rolldown/utils'))
    // happy-dom shares prototypes across windows, so its loader is evaluated in each realm instead.
    if (url === dom && options.environment !== 'happy-dom') return namespaceOf(environment)
    if (isBuiltin(url)) {
      const builtin = hostRequire(url)

      if (url === 'node:util') return namespaceOf(util)
      if (url === 'node:module') return namespaceOf({ ...builtin, Module: LocalModule, createRequire: localRequire }, LocalModule)

      return namespaceOf(builtin)
    }

    const filename = fileURLToPath(url)

    if (isEsm(filename, url)) return undefined

    return namespaceOf(localRequire(url)(filename))
  }

  async function evaluateEsm(url: string, filename: string, entry: EsmEntry) {
    // Vite's SSR transform rewrites imports and exports into calls the registry supplies, so the module runs
    // as a Script like any other code here. Loading it with SourceTextModule instead pins its context.
    const { moduleRunnerTransform } = await import('vite')
    const source = readFileSync(filename, 'utf8')
    const transformed = await moduleRunnerTransform(source, null, url, source)

    if (!transformed) throw new Error(`Cannot transform ${url}`)

    const { namespace } = entry
    const execute = compileModule(context, url, transformed.code, signature)

    entry.started = true
    await execute(
      (id: string) => importNamespace(resolve(id, url), false),
      (id: string) => Promise.resolve(importNamespace(resolve(id, url), true)),
      namespace,
      (source: Namespace) => exportAll(namespace, source),
      (name: string, getter: () => unknown) => {
        Object.defineProperty(namespace, name, { enumerable: true, configurable: true, get: getter })
      },
      { url, filename, dirname: dirname(filename), main: false, resolve: (id: string) => resolve(id, url) },
    )
  }

  function esmEntry(url: string, filename: string): EsmEntry {
    const found = entries.get(url)

    if (found) return found

    const entry: EsmEntry = { namespace: Object.create(null), started: false, evaluating: true }

    entries.set(url, entry)
    entry.evaluation = evaluateEsm(url, filename, entry).then(
      () => {
        entry.evaluating = false
      },
      (error: unknown) => {
        entries.delete(url)
        entry.evaluating = false
        throw error
      },
    )
    entry.evaluation.catch(() => {})

    return entry
  }

  // A static import of a module whose body is already running is an import cycle: return its partial namespace,
  // as ESM does, rather than waiting on the module that is waiting on us.
  function importNamespace(url: string, dynamic: boolean): Namespace | Promise<Namespace> {
    const known = values.get(url)

    if (known) return known

    let entry = entries.get(url)

    if (!entry) {
      const value = valueNamespace(url)

      if (value) {
        values.set(url, value)

        return value
      }

      entry = esmEntry(url, fileURLToPath(url))
    }

    if (!dynamic && entry.started && entry.evaluating) return entry.namespace

    return entry.evaluation!.then(() => entry.namespace)
  }

  function importEntry(id: string, parent: string): Promise<Namespace> {
    return Promise.resolve(importNamespace(resolve(id, parent), true))
  }

  function load(id: string, parent: string): Promise<Module> {
    const url = resolve(id, parent)
    let pending = loads.get(url)

    if (!pending) {
      pending = Promise.resolve(importNamespace(url, true)).then(async (namespace) => {
        const mod = new SyntheticModule(Object.keys(namespace), function () {
          for (const key of Object.keys(namespace)) this.setExport(key, namespace[key])
        }, { context, identifier: url })

        await mod.link(() => {
          throw new Error(`Unexpected import from ${url}`)
        })
        await mod.evaluate()

        return mod
      })
      loads.set(url, pending)
    }

    return pending
  }

  return { load, importEntry, compile: compileModule.bind(null, context) }
}

// Native bindings can check VM regex literals against the worker's constructor. The worker is terminated, not reused.
function patchRegExp() {
  Object.defineProperty(RegExp, Symbol.hasInstance, {
    configurable: true,
    value(this: typeof RegExp, value: unknown) {
      return (this === RegExp && types.isRegExp(value)) || Function.prototype[Symbol.hasInstance].call(this, value)
    },
  })
}

/**
 * One VM context for the whole worker (`isolate: false` with `vm: true`): setup files and dependencies load once and
 * files share globals and modules, as they do outside a VM, but none of it runs on the worker's own globals.
 */
export async function createSharedRuntime(options: WorkerOptions, request: Parameters<typeof createRuntime>[1]) {
  if (options.vmNative) patchRegExp()

  const { load, importEntry, compile } = createRegistry(options)
  const instance = await importer.run(load, async () => {
    const { createRuntime } = (await importEntry(runtime, import.meta.url)) as typeof import('./file-runtime.js')

    return createRuntime(structuredClone(options), request, compile)
  })

  return {
    run: (file: string) => importer.run(load, () => instance.run(file)),
    close: () => importer.run(load, () => instance.close()),
  }
}
