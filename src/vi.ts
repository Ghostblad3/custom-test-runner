import type { Clock } from '@sinonjs/fake-timers'
import type { FunctionLike, Mock } from 'jest-mock'
import { syncBuiltinESMExports } from 'node:module'
import { types } from 'node:util'
import { install, withGlobal } from '@sinonjs/fake-timers'
import { ModuleMocker } from 'jest-mock'
import { resetConditions, resolveBehavior, when } from './conditions.js'

type Module = Record<string, unknown>
type ImportOriginal<T> = () => Promise<T>
type Factory<T = Module> = (importOriginal: ImportOriginal<T>) => unknown
type ModuleTarget<T> = string | Promise<T>
type TimerOptions = NonNullable<Parameters<typeof install>[0]>
type FakeMethod = NonNullable<TimerOptions['toFake']>[number]
type FakeTimersOptions = TimerOptions & { toNotFake?: FakeMethod[]; fakeNodeBuiltins?: boolean }
export interface WaitForOptions {
  interval?: number
  timeout?: number
  message?: string
}

export interface MockEntry {
  factory?: Factory
  spy?: boolean
  result?: Promise<unknown>
}

export interface ModuleMocks {
  register(specifier: string, importer: string, entry?: MockEntry): void
  actual<T>(specifier: string, importer: string): Promise<T>
  requireActual(specifier: string, importer: string): unknown
  mocked<T>(specifier: string, importer: string): Promise<T>
  reset(): void
}

const mocker = new ModuleMocker(globalThis)
const settled = new WeakMap<object, { type: 'fulfilled' | 'rejected'; value: unknown }>()
const tracked = new WeakMap<object, object>()
const stubbedGlobals = new Map<object, Map<PropertyKey, PropertyDescriptor | undefined>>()
const spyDescriptors = new Map<object, Map<PropertyKey, PropertyDescriptor>>()
const realDate = Date
const realSetTimeout = globalThis.setTimeout
const realClearTimeout = globalThis.clearTimeout
const realSetInterval = globalThis.setInterval
const realClearInterval = globalThis.clearInterval
let timers: ReturnType<typeof install> | undefined
let timersPatchNodeBuiltins = false
let moduleMocks: ModuleMocks | undefined

function track<T extends FunctionLike>(mock: Mock<T>): Mock<T> {
  const existing = tracked.get(mock)
  if (existing) return existing as Mock<T>
  function record(result: unknown) {
    if (types.isPromise(result) && !settled.has(result)) {
      result.then(
        (value) => {
          settled.set(result, { type: 'fulfilled', value })
        },
        (value) => {
          settled.set(result, { type: 'rejected', value })
        },
      )
    }
    return result
  }
  const proxy = new Proxy(mock, {
    apply(target, receiver, args) {
      const behavior = resolveBehavior(proxy, receiver, args)
      if (!behavior) return record(Reflect.apply(target, receiver, args))
      let outcome: { error: unknown } | { result: unknown } = { result: undefined }
      target.withImplementation(behavior as T, () => {
        try {
          outcome = { result: Reflect.apply(target, receiver, args) }
        } catch (error) {
          outcome = { error }
        }
      })
      if ('error' in outcome) throw outcome.error
      return record(outcome.result)
    },
    get(target, key, receiver) {
      const value = Reflect.get(target, key, receiver)
      if (typeof value !== 'function' || !(typeof key === 'string' && key.startsWith('mock')))
        return value
      return (...args: unknown[]) => {
        if (key === 'mockReset' || key === 'mockRestore') resetConditions(proxy)
        const result = Reflect.apply(value, target, args)
        return result === target ? proxy : result
      }
    },
  })
  tracked.set(mock, proxy)
  tracked.set(proxy, proxy)
  return proxy
}

function fn<T extends FunctionLike = (...args: unknown[]) => unknown>(implementation?: T): Mock<T> {
  return track(mocker.fn(implementation))
}

const spyOn = new Proxy(mocker.spyOn.bind(mocker), {
  apply(target, receiver, args) {
    const [object, key, access] = args
    if (object === null || (typeof object !== 'object' && typeof object !== 'function')) {
      return Reflect.apply(target, receiver, args)
    }
    const existing = Object.getOwnPropertyDescriptor(object, key)
    const spy = Reflect.apply(target, receiver, args)
    if (!mocker.isMockFunction(spy)) return spy
    const proxy = track(spy as Mock)
    if (proxy !== spy) {
      const descriptor = Object.getOwnPropertyDescriptor(object, key)
      if (descriptor && (access === 'get' || access === 'set')) {
        Object.defineProperty(object, key, { ...descriptor, [access]: proxy })
      } else if (descriptor && 'value' in descriptor) {
        Object.defineProperty(object, key, { ...descriptor, value: proxy })
      } else if (descriptor?.get) {
        Object.defineProperty(object, key, { ...descriptor, get: () => proxy })
      }
      const installed = Object.getOwnPropertyDescriptor(object, key)
      if (installed && !sameProperty(installed, existing)) {
        const descriptors = spyDescriptors.get(object) ?? new Map<PropertyKey, PropertyDescriptor>()
        descriptors.set(key, installed)
        spyDescriptors.set(object, descriptors)
      }
    }
    return proxy
  },
})

function sameProperty(left: PropertyDescriptor, right?: PropertyDescriptor) {
  return right !== undefined && left.value === right.value && left.get === right.get && left.set === right.set
}

export function resolvedResults(value: unknown) {
  if (!mocker.isMockFunction(value)) throw new TypeError('Expected a spy or mock function')
  return value.mock.results.map((result) => {
    if (result.type !== 'return') return { resolved: false, value: undefined }
    if (!types.isPromise(result.value)) return { resolved: true, value: result.value }
    const outcome = settled.get(result.value)
    return { resolved: outcome?.type === 'fulfilled', value: outcome?.value }
  })
}
export function attachModuleMocks(state: ModuleMocks) {
  moduleMocks = state
}

function mocks() {
  if (!moduleMocks) throw new Error('Module mocking requires running tests with custom-test-runner')
  return moduleMocks
}

function clock(): Clock {
  if (!timers) throw new Error('Fake timers are not enabled. Call vi.useFakeTimers() first.')
  return timers
}

export function waitForResult<T>(
  callback: () => T,
  options: WaitForOptions,
  advanceClock = true,
): Promise<Awaited<T>> {
  const { interval = 50, timeout = 1000, message } = options
  if (!Number.isFinite(interval) || interval < 0 || !Number.isFinite(timeout) || timeout < 0) {
    throw new RangeError('Polling interval and timeout must be non-negative finite numbers')
  }
  let watchdog: ReturnType<typeof setTimeout>
  let checks: ReturnType<typeof setInterval>
  return new Promise<Awaited<T>>((resolve, reject) => {
    let pending = false
    let last: { error: unknown } | undefined
    function check() {
      try {
        if (advanceClock) timers?.tick(interval)
      } catch (error) {
        reject(error)
        return
      }
      if (pending) return
      pending = true
      try {
        Promise.resolve(callback()).then(resolve, (error: unknown) => {
          last = { error }
          pending = false
        })
      } catch (error) {
        last = { error }
        pending = false
      }
    }
    check()
    watchdog = realSetTimeout(() => {
      if (message === undefined && last) {
        reject(last.error)
        return
      }
      const detail = message && advanceClock && last?.error instanceof Error
        ? `${message}: ${last.error.message}`
        : message ?? `Callback did not succeed within ${timeout} ms`
      reject(new Error(detail, { cause: last?.error }))
    }, timeout)
    checks = realSetInterval(check, interval)
  }).finally(() => {
    realClearTimeout(watchdog)
    realClearInterval(checks)
  })
}

function specifier(input: ModuleTarget<unknown>): string {
  if (typeof input === 'string') return input
  throw new TypeError('Module mocking requires a string or a transformable import() expression')
}

function callerUrl() {
  for (const line of new Error().stack?.split('\n').slice(1) ?? []) {
    const match = line.match(/(?:\(|at )((?:file:\/\/|\/|[A-Za-z]:[\\/]).+?):\d+:\d+\)?$/)
    if (match && !/[/\\]dist[/\\]vi\.js$/.test(match[1])) return match[1]
  }
  throw new Error('Could not determine which module called vi')
}

function entry<T>(factory?: Factory<T> | { spy?: boolean }): MockEntry {
  return typeof factory === 'function'
    ? { factory: (original) => factory(async () => (await original()) as T) }
    : { spy: factory?.spy }
}

export function automock(module: unknown, spy: boolean) {
  const seen = new WeakMap<object, unknown>()
  function properties(from: object, to: object, skip: (key: PropertyKey) => boolean) {
    for (const key of Reflect.ownKeys(from)) {
      if (skip(key)) continue
      const descriptor = Object.getOwnPropertyDescriptor(from, key)
      if (!descriptor) continue
      if ('value' in descriptor) descriptor.value = copy(descriptor.value)
      else {
        if (descriptor.get) descriptor.get = copy(descriptor.get) as () => unknown
        if (descriptor.set) descriptor.set = copy(descriptor.set) as (value: unknown) => void
      }
      Object.defineProperty(to, key, descriptor)
    }
  }
  function copy(value: unknown): unknown {
    if ((typeof value !== 'object' || value === null) && typeof value !== 'function') return value
    if (seen.has(value)) return seen.get(value)
    if (typeof value === 'function') {
      const mock: Mock<(...args: unknown[]) => unknown> = fn(
        spy
          ? function (this: unknown, ...args: unknown[]): unknown {
              return this instanceof mock
                ? Reflect.construct(value, args, mock)
                : Reflect.apply(value, this, args)
            }
          : undefined,
      ).mockName(value.name)
      seen.set(value, mock)
      if (value.prototype && typeof value.prototype === 'object') {
        const prototype = Object.create(value.prototype)
        seen.set(value.prototype, prototype)
        const keys = new Set<PropertyKey>(['constructor'])
        for (
          let ancestor = value.prototype;
          ancestor && ancestor !== Object.prototype;
          ancestor = Object.getPrototypeOf(ancestor)
        ) {
          properties(ancestor, prototype, (key) => keys.has(key))
          for (const key of Reflect.ownKeys(ancestor)) keys.add(key)
        }
        Object.defineProperty(prototype, 'constructor', {
          value: mock,
          configurable: true,
          writable: true,
        })
        mock.prototype = prototype
      }
      for (
        let ancestor = value;
        ancestor && ancestor !== Function.prototype;
        ancestor = Object.getPrototypeOf(ancestor)
      ) {
        properties(ancestor, mock, (key) => Object.hasOwn(mock, key))
      }
      return mock
    }
    if (Array.isArray(value)) return spy ? value : []
    const tag = Object.prototype.toString.call(value)
    if (tag !== '[object Object]' && tag !== '[object Module]') return value
    const result = Object.create(Object.getPrototypeOf(value))
    seen.set(value, result)
    if (tag === '[object Module]') {
      for (const [key, exported] of Object.entries(value)) Reflect.set(result, key, copy(exported))
    } else properties(value, result, () => false)
    return result
  }
  return copy(module)
}

export const vi = {
  fn,
  spyOn,
  waitFor<T>(callback: () => T, options: number | WaitForOptions = {}) {
    return waitForResult(callback, typeof options === 'number' ? { timeout: options } : options)
  },
  isMockFunction: mocker.isMockFunction.bind(mocker),
  clearAllMocks() {
    mocker.clearAllMocks()
    return vi
  },
  resetAllMocks() {
    mocker.resetAllMocks()
    resetConditions()
    return vi
  },
  restoreAllMocks() {
    const replaced: { object: object; key: PropertyKey; current?: PropertyDescriptor }[] = []
    for (const [object, descriptors] of spyDescriptors) {
      for (const [key, installed] of descriptors) {
        const current = Object.getOwnPropertyDescriptor(object, key)
        if (!sameProperty(installed, current)) {
          replaced.push({ object, key, current })
        }
      }
    }
    mocker.restoreAllMocks()
    // Jest restores unconditionally, but a spy can already have been replaced by useRealTimers.
    for (const { object, key, current } of replaced) {
      if (current) Object.defineProperty(object, key, current)
      else if (!Reflect.deleteProperty(object, key)) {
        throw new TypeError(`Cannot restore ${String(key)}`)
      }
    }
    spyDescriptors.clear()
    return vi
  },
  stubGlobal(name: PropertyKey, value: unknown) {
    const window: unknown = Reflect.get(globalThis, 'window')
    const targets =
      typeof window === 'object' && window !== null && window !== globalThis
        ? [globalThis, window]
        : [globalThis]
    for (const target of targets) {
      const descriptors =
        stubbedGlobals.get(target) ?? new Map<PropertyKey, PropertyDescriptor | undefined>()
      const original = Object.getOwnPropertyDescriptor(target, name)
      Object.defineProperty(target, name, {
        configurable: original?.configurable ?? true,
        enumerable: original?.enumerable ?? true,
        writable: true,
        value,
      })
      if (!descriptors.has(name)) descriptors.set(name, original)
      stubbedGlobals.set(target, descriptors)
    }
    return vi
  },
  unstubAllGlobals() {
    for (const [target, descriptors] of stubbedGlobals) {
      for (const [name, descriptor] of descriptors) {
        if (descriptor) Object.defineProperty(target, name, descriptor)
        else if (!Reflect.deleteProperty(target, name)) {
          throw new TypeError(`Cannot restore global ${String(name)}`)
        }
      }
    }
    stubbedGlobals.clear()
    return vi
  },
  when<T extends FunctionLike>(mock: Mock<T>, options?: Parameters<typeof when>[1]) {
    if (!mocker.isMockFunction(mock) || !tracked.has(mock))
      throw new TypeError('Expected a mock created by vi')
    return when(mock, options)
  },
  mocked: mocker.mocked.bind(mocker),
  useFakeTimers(options?: FakeTimersOptions) {
    if (!timers) {
      const { toFake, toNotFake, fakeNodeBuiltins = false, now = realDate.now(), ...rest } =
        options ?? {}
      if (toFake && toNotFake) throw new TypeError('toFake and toNotFake cannot be used together')
      const timerConfig = toFake
        ? { ...rest, now, toFake }
        : {
            ...rest,
            now,
            toNotFake: [
              ...new Set<FakeMethod>(['nextTick', 'queueMicrotask', ...(toNotFake ?? [])]),
            ],
          }
      // Libraries like React can use node:timers to schedule work outside the fake clock.
      const installTimers = fakeNodeBuiltins
        ? install
        : withGlobal(new Proxy(globalThis, {})).install
      timers = installTimers(timerConfig)
      timersPatchNodeBuiltins = fakeNodeBuiltins
      if (timersPatchNodeBuiltins) syncBuiltinESMExports()
    }
    return vi
  },
  useRealTimers() {
    timers?.uninstall()
    timers = undefined
    if (timersPatchNodeBuiltins) syncBuiltinESMExports()
    timersPatchNodeBuiltins = false
    return vi
  },
  isFakeTimers: () => timers !== undefined,
  getRealSystemTime: () => realDate.now(),
  getMockedSystemTime: () => (timers ? new realDate(timers.now) : null),
  setSystemTime: (now: number | Date = realDate.now()) => clock().setSystemTime(now),
  getTimerCount: () => clock().countTimers(),
  runAllTimers: () => {
    clock().runAll()
    return vi
  },
  runAllTimersAsync: async () => {
    await clock().runAllAsync()
    return vi
  },
  advanceTimersByTime: (ms: number) => {
    clock().tick(ms)
    return vi
  },
  advanceTimersByTimeAsync: async (ms: number) => {
    await clock().tickAsync(ms)
    return vi
  },
  advanceTimersToNextTimer: () => {
    clock().next()
    return vi
  },
  advanceTimersToNextTimerAsync: async () => {
    await clock().nextAsync()
    return vi
  },
  runOnlyPendingTimers: () => {
    clock().runToLast()
    return vi
  },
  runOnlyPendingTimersAsync: async () => {
    await clock().runToLastAsync()
    return vi
  },
  runAllTicks: () => {
    clock().runMicrotasks()
    return vi
  },
  clearAllTimers: () => {
    clock().reset()
    return vi
  },
  mock<T = Module>(path: ModuleTarget<T>, factory?: Factory<T> | { spy?: boolean }) {
    mocks().register(specifier(path), callerUrl(), entry(factory))
  },
  doMock<T = Module>(path: ModuleTarget<T>, factory?: Factory<T> | { spy?: boolean }) {
    mocks().register(specifier(path), callerUrl(), entry(factory))
  },
  unmock(path: ModuleTarget<unknown>) {
    mocks().register(specifier(path), callerUrl())
  },
  doUnmock(path: ModuleTarget<unknown>) {
    mocks().register(specifier(path), callerUrl())
  },
  importActual<T = Module>(path: string) {
    return mocks().actual<T>(path, callerUrl())
  },
  requireActual<T = Module>(path: string) {
    return mocks().requireActual(path, callerUrl()) as T
  },
  importMock<T = Module>(path: string) {
    return mocks().mocked<T>(path, callerUrl())
  },
  resetModules() {
    mocks().reset()
    return vi
  },
  hoisted<T>(callback: () => T): T {
    return callback()
  },
}

export const vitest = vi
