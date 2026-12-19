import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import type { Environment } from './config.js'
import type { WorkerOptions } from './protocol.js'

interface DOMWindow {
  AbortController: typeof AbortController
  EventTarget: typeof EventTarget
  document: unknown
  close: () => void
}

const preferWindow = new Set([
  'AbortController', 'AbortSignal', 'CustomEvent', 'DOMException', 'Event', 'EventTarget',
  'FormData', 'File', 'Blob', 'Headers', 'navigator', 'localStorage', 'sessionStorage',
])
const skip = new Set(['global', 'globalThis', 'window', 'self', 'top', 'parent', 'undefined', 'NaN', 'Infinity'])
const nativeFetchGlobals = new Set(['Headers', 'AbortController', 'AbortSignal'])

function bridgeEventSignals(window: DOMWindow) {
  const prototype = window.EventTarget.prototype
  const original = prototype.addEventListener
  const signals = new WeakMap<AbortSignal, AbortSignal>()
  prototype.addEventListener = function (type, listener, options) {
    const config = typeof options === 'object' ? options : undefined
    const signal = config?.signal
    if (config && signal instanceof AbortSignal) {
      let compatible = signals.get(signal)
      if (!compatible) {
        const controller = new window.AbortController()
        compatible = controller.signal
        if (signal.aborted) controller.abort(signal.reason)
        else signal.addEventListener('abort', () => controller.abort(signal.reason), { once: true })
        signals.set(signal, compatible)
      }
      options = { capture: config.capture, once: config.once, passive: config.passive, signal: compatible }
    }
    return original.call(this, type, listener, options)
  }
  return () => { prototype.addEventListener = original }
}

function resolveEnvironment(root: string, environment: string): string {
  const require = createRequire(resolve(root, 'package.json'))
  return pathToFileURL(require.resolve(environment)).href
}

/** Imports the DOM library early so the later setup finds it in the module cache. */
export function preloadEnvironment(root: string, environment: Environment): void {
  if (environment === 'node') return
  try {
    import(resolveEnvironment(root, environment)).catch(() => {})
  }
  catch {}
}

export async function setupEnvironment(options: WorkerOptions) {
  const { environment, environmentOptions, root } = options
  if (environment === 'node') return () => {}
  let url: string
  try {
    url = resolveEnvironment(root, environment)
  }
  catch (error) {
    throw new Error(`Install ${environment} in the test project to use the ${environment} environment`, { cause: error })
  }
  const dom = await import(url)
  const config = { url: 'http://localhost:3000/', ...environmentOptions?.[environment] }
  const window: DOMWindow = environment === 'jsdom'
    ? new dom.JSDOM('', { pretendToBeVisual: true, ...config }).window
    : new dom.Window(config)
  const nativeFetch = options.vitestAlias && environment === 'jsdom'
  const restoreEvents = nativeFetch ? bridgeEventSignals(window) : undefined
  const previous = new Map<string, PropertyDescriptor | undefined>()
  function define(key: string, value: PropertyDescriptor) {
    const descriptor = Object.getOwnPropertyDescriptor(globalThis, key)
    if (descriptor && !descriptor.configurable) return
    previous.set(key, descriptor)
    Object.defineProperty(globalThis, key, { configurable: true, ...value })
  }
  try {
    const testWindow = options.vitestAlias ? globalThis : window
    for (const key of ['window', 'self', 'top', 'parent']) {
      define(key, { value: testWindow, writable: true })
    }
    const keys = new Set<string>()
    for (let object = window; object && object !== Object.prototype; object = Object.getPrototypeOf(object)) {
      for (const key of Object.getOwnPropertyNames(object)) keys.add(key)
    }
    for (const key of keys) {
      if (nativeFetch && nativeFetchGlobals.has(key) && key in globalThis) continue
      if (skip.has(key) || (key in globalThis && !preferWindow.has(key))) continue
      define(key, {
        get: () => {
          const value = Reflect.get(window, key)
          return typeof value === 'function' && /^[a-z]/.test(key) ? value.bind(window) : value
        },
        set: value => { Reflect.set(window, key, value) },
      })
    }
  }
  catch (error) {
    teardown()
    throw error
  }
  return teardown

  function teardown() {
    try { window.close() }
    finally {
      restoreEvents?.()
      for (const [key, descriptor] of previous) {
        if (descriptor) Object.defineProperty(globalThis, key, descriptor)
        else Reflect.deleteProperty(globalThis, key)
      }
    }
  }
}
