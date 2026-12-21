import type { createRuntime } from './file-runtime.js'
import type { WorkerOptions } from './protocol.js'
import { AsyncLocalStorage, createHook } from 'node:async_hooks'
import { readFileSync } from 'node:fs'
import { Module as CommonJsModule, createRequire, findPackageJSON, isBuiltin } from 'node:module'
import { dirname, extname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { types } from 'node:util'
import { cachedDataVersionTag } from 'node:v8'
import { constants, createContext, Script, SourceTextModule, SyntheticModule, type Module } from 'node:vm'
import * as environment from './environment.js'
import { virtualModules } from './commonjs-mocks.js'
import { compileModule } from './vm-compiler.js'
import * as vite from 'vite/module-runner'

const runtime = new URL('./file-runtime.js', import.meta.url).href
const api = new URL('./index.js', import.meta.url).href
const dom = new URL('./environment.js', import.meta.url).href
const viteRunner = import.meta.resolve('vite/module-runner')
const rolldownUtils = import.meta.resolve('rolldown/utils')
const hostRequire = createRequire(import.meta.url)
const runtimeDirectory = new URL('./', import.meta.url).href
// Keep compilation artifacts, never namespaces or evaluated user exports.
const compiled = new Map<string, { source: string; cachedData: Buffer }>()
const scripts = new Map<string, Script>()
const importer = new AsyncLocalStorage<(id: string, parent: string) => Promise<Module>>()
let version = cachedDataVersionTag()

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
  const manifest = filename.endsWith('.js') && findPackageJSON(url)

  return filename.endsWith('.mjs') || (!!manifest && JSON.parse(readFileSync(manifest, 'utf8')).type === 'module')
}

function createRegistry(options: WorkerOptions) {
  const context = createContext(constants.DONT_CONTEXTIFY)
  const modules = new Map<string, Module>()
  const loads = new Map<string, Promise<Module>>()
  const cache: NodeJS.Dict<NodeJS.Module> = Object.create(null)

  for (const name of Object.getOwnPropertyNames(globalThis)) {
    if (name in context) continue

    const descriptor = Object.getOwnPropertyDescriptor(globalThis, name)!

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
      if (id === 'custom-test-runner' || (options.vitestAlias && id === 'vitest')) return modules.get(api)!.namespace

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

  function synthetic(url: string, value: unknown, defaultExport = value) {
    const keys = new Set(Object.keys(Object(value)))

    keys.add('default')

    return new SyntheticModule([...keys], function () {
      for (const key of keys) this.setExport(key, key === 'default' ? defaultExport : Reflect.get(Object(value), key))
    }, { context, identifier: url })
  }

  function resolve(id: string, parent: string) {
    if (id === 'custom-test-runner' || (options.vitestAlias && id === 'vitest')) return api

    return import.meta.resolve(id, parent)
  }

  function instantiate(url: string): Module {
    // happy-dom shares prototypes across windows, so evaluate its loader and bundle in each realm.
    if (url === dom && options.environment !== 'happy-dom') return synthetic(url, environment)
    if (url === viteRunner) return synthetic(url, vite)
    if (url === rolldownUtils) return synthetic(url, hostRequire('rolldown/utils'))
    if (isBuiltin(url)) {
      const builtin = hostRequire(url)

      if (url === 'node:util') return synthetic(url, util)
      if (url === 'node:module')
        return synthetic(url, { ...builtin, Module: LocalModule, createRequire: localRequire }, LocalModule)

      return synthetic(url, builtin)
    }

    const filename = fileURLToPath(url)

    if (!isEsm(filename, url)) return synthetic(url, localRequire(url)(filename))

    const tag = cachedDataVersionTag()

    if (tag !== version) {
      compiled.clear()
      version = tag
    }

    const cached = compiled.get(url)
    const source = cached?.source ?? readFileSync(filename, 'utf8')
    const compile = (cachedData?: Buffer) => new SourceTextModule(source, {
      context,
      identifier: url,
      cachedData,
      initializeImportMeta(meta) {
        Object.assign(meta, { url, filename, dirname: dirname(filename), main: false, resolve: (id: string) => resolve(id, url) })
      },
      importModuleDynamically: (id) => load(id, url),
    })

    if (cached) {
      try {
        return compile(cached.cachedData)
      } catch (error) {
        if (!error || typeof error !== 'object' || !('code' in error) || error.code !== 'ERR_VM_MODULE_CACHED_DATA_REJECTED')
          throw error

        compiled.delete(url)
      }
    }

    const mod = compile()
    const stable = url.startsWith(runtimeDirectory) || url.includes('/node_modules/')

    if (stable && 'createCachedData' in mod && typeof mod.createCachedData === 'function')
      compiled.set(url, { source, cachedData: mod.createCachedData() })

    return mod
  }

  function get(url: string) {
    let mod = modules.get(url)

    if (!mod) {
      mod = instantiate(url)
      modules.set(url, mod)
    }

    return mod
  }

  async function evaluate(url: string) {
    const mod = get(url)

    if (mod.status === 'unlinked') await mod.link((id, parent) => get(resolve(id, parent.identifier)))

    await mod.evaluate()

    return mod
  }

  function load(id: string, parent: string) {
    const url = resolve(id, parent)
    let pending = loads.get(url)

    if (!pending) {
      pending = evaluate(url)
      loads.set(url, pending)
    }

    return pending
  }

  return { load, compile: compileModule.bind(null, context) }
}

export async function runIsolated(file: string, options: WorkerOptions, request: Parameters<typeof createRuntime>[1]) {
  const timers = new Map<number, NodeJS.Timeout | NodeJS.Immediate>()
  const hook = createHook({
    init(id, type, _, resource) {
      if (type === 'Timeout') timers.set(id, resource as NodeJS.Timeout)
      if (type === 'Immediate') timers.set(id, resource as NodeJS.Immediate)
    },
    destroy(id) { timers.delete(id) },
  })
  const env = process.env
  const listeners = new Map(process.eventNames().map(name => [name, process.rawListeners(name)]))
  const regExpCheck = Object.getOwnPropertyDescriptor(RegExp, Symbol.hasInstance)

  process.env = { ...env }
  hook.enable()

  try {
    if (options.vmNative) {
      // Native bindings can check VM regex literals against the worker's constructor.
      Object.defineProperty(RegExp, Symbol.hasInstance, {
        configurable: true,
        value(this: typeof RegExp, value: unknown) {
          return (this === RegExp && types.isRegExp(value)) || Function.prototype[Symbol.hasInstance].call(this, value)
        },
      })
    }

    const { load, compile } = createRegistry(options)

    return await importer.run(load, async () => {
      const entry = await load(runtime, import.meta.url)
      const { createRuntime } = entry.namespace as typeof import('./file-runtime.js')
      const instance = await createRuntime(structuredClone(options), request, compile)

      try {
        return await instance.run(file)
      } finally {
        await instance.close()
      }
    })
  } finally {
    hook.disable()
    process.env = env

    if (options.vmNative) {
      if (regExpCheck) Object.defineProperty(RegExp, Symbol.hasInstance, regExpCheck)
      else Reflect.deleteProperty(RegExp, Symbol.hasInstance)
    }

    for (const name of new Set([...listeners.keys(), ...process.eventNames()])) {
      const previous = listeners.get(name) ?? []
      const current = process.rawListeners(name)

      if (previous.length === current.length && previous.every((fn, i) => current[i] === fn)) continue

      process.removeAllListeners(name)

      for (const listener of previous) process.on(name, listener as (...args: unknown[]) => void)
    }

    for (const timer of timers.values()) {
      if ('refresh' in timer) clearTimeout(timer)
      else clearImmediate(timer)
    }
  }
}
