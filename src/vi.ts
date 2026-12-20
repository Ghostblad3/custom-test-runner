import type { FunctionLike, Mock } from 'jest-mock'
import { types } from 'node:util'
import { ModuleMocker } from 'jest-mock'
import { resetConditions, resolveBehavior, when } from './conditions.js'
import { automock as createAutomock } from './vi/automock.js'
import { waitForResult as pollResult, type WaitForOptions } from './vi/wait-for.js'
import {
  advanceFakeTime,
  createTimerApi,
  type FakeTimersOptions,
} from './vi/timers.js'

export type { WaitForOptions } from './vi/wait-for.js'

type Module = Record<string, unknown>
type ImportOriginal<T> = () => Promise<T>
type Factory<T = Module> = (importOriginal: ImportOriginal<T>) => unknown
type ModuleTarget<T> = string | Promise<T>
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

/** Polls assertions and advances the runner's fake clock when requested. */
export function waitForResult<T>(
  callback: () => T,
  options: WaitForOptions,
  advanceClock = true,
): Promise<Awaited<T>> {
  return pollResult(callback, options, advanceClock, advanceFakeTime)
}

function specifier(input: ModuleTarget<unknown>): string {
  if (typeof input === 'string') return input

  throw new TypeError('Module mocking requires a string or a transformable import() expression')
}

function callerUrl() {
  const lines = new Error().stack?.split('\n') ?? []

  for (let i = 1, n = lines.length; i < n; i++) {
    const match = lines[i].match(/(?:\(|at )((?:file:\/\/|\/|[A-Za-z]:[\\/]).+?):\d+:\d+\)?$/)

    if (match && !/[/\\]dist[/\\]vi\.js$/.test(match[1])) return match[1]
  }

  throw new Error('Could not determine which module called vi')
}

function entry<T>(factory?: Factory<T> | { spy?: boolean }): MockEntry {
  return typeof factory === 'function'
    ? { factory: (original) => factory(async () => (await original()) as T) }
    : { spy: factory?.spy }
}

/** Creates a recursive mock using the same tracked mock factory as vi.fn(). */
export function automock(module: unknown, spy: boolean) {
  return createAutomock(module, spy, fn)
}

const timerOperations = createTimerApi()

export const vi = {
  fn,
  spyOn,
  ...timerOperations,
  useFakeTimers(options?: FakeTimersOptions) {
    timerOperations.useFakeTimers(options)

    return vi
  },
  useRealTimers() {
    timerOperations.useRealTimers()

    return vi
  },
  runAllTimers() {
    timerOperations.runAllTimers()

    return vi
  },
  async runAllTimersAsync() {
    await timerOperations.runAllTimersAsync()

    return vi
  },
  advanceTimersByTime(ms: number) {
    timerOperations.advanceTimersByTime(ms)

    return vi
  },
  async advanceTimersByTimeAsync(ms: number) {
    await timerOperations.advanceTimersByTimeAsync(ms)

    return vi
  },
  advanceTimersToNextTimer() {
    timerOperations.advanceTimersToNextTimer()

    return vi
  },
  async advanceTimersToNextTimerAsync() {
    await timerOperations.advanceTimersToNextTimerAsync()

    return vi
  },
  runOnlyPendingTimers() {
    timerOperations.runOnlyPendingTimers()

    return vi
  },
  async runOnlyPendingTimersAsync() {
    await timerOperations.runOnlyPendingTimersAsync()

    return vi
  },
  runAllTicks() {
    timerOperations.runAllTicks()

    return vi
  },
  clearAllTimers() {
    timerOperations.clearAllTimers()

    return vi
  },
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
    for (let i = 0, n = replaced.length; i < n; i++) {
      const { object, key, current } = replaced[i]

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

    for (let i = 0, n = targets.length; i < n; i++) {
      const target = targets[i]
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
