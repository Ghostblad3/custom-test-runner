import { types } from 'node:util'
import { resetConditions, resolveBehavior } from './conditions.js'

import type { Callable, FunctionLike, History, Mock, Mocked, MockedFunction } from './spy-types.js'
export type {
  FunctionLike,
  Mock,
  MockInstance,
  Mocked,
  MockedClass,
  MockedFunction,
  MockedObject,
} from './spy-types.js'

export function mocked<T>(value: T, options?: { shallow?: false }): Mocked<T>
export function mocked<T>(
  value: T,
  options: { shallow: true },
): T extends FunctionLike
  ? MockedFunction<T>
  : { [K in keyof T]: T[K] extends FunctionLike ? MockedFunction<T[K]> : T[K] }
export function mocked(value: unknown) {
  return value
}

export const settled = new WeakMap<object, { type: 'fulfilled' | 'rejected'; value: unknown }>()
const mocks = new WeakSet<object>()
const restoreCallbacks = new Set<() => void>()
let callHistories = new WeakMap<object, History<Callable>>()
let resetGeneration = 0
let invocationOrder = 0

export function isMockFunction(value: unknown): value is Mock {
  return typeof value === 'function' && mocks.has(value)
}

export function clearAllMocks() {
  callHistories = new WeakMap()
}

export function resetAllMocks() {
  clearAllMocks()
  resetConditions()
  resetGeneration++
}

export function restoreAllMocks() {
  const pending = Array.from(restoreCallbacks)

  for (let i = pending.length - 1; i >= 0; i--) pending[i]()
}

export function fn<T extends FunctionLike = Callable>(implementation?: T): Mock<T>
export function fn(implementation?: FunctionLike): FunctionLike {
  let version = resetGeneration
  let currentImplementation = implementation
  let oneTimeImplementations: FunctionLike[] = []
  let name = 'jest.fn()'

  function refreshAfterReset() {
    if (version !== resetGeneration) {
      version = resetGeneration
      // As in Vitest 3+, a reset returns to the implementation given to vi.fn(), not to nothing.
      currentImplementation = implementation
      oneTimeImplementations = []
      name = 'jest.fn()'
    }
  }

  function getCallHistory(): History<Callable> {
    let state = callHistories.get(mock)

    if (!state) {
      state = { calls: [], contexts: [], instances: [], results: [], invocationCallOrder: [] }
      callHistories.set(mock, state)
    }

    return state
  }

  function mock(this: unknown, ...args: unknown[]) {
    refreshAfterReset()
    const state = getCallHistory()
    const index = state.calls.length

    state.calls.push(args)
    state.lastCall = args
    state.contexts.push(this)
    state.instances.push(this)
    state.invocationCallOrder.push(++invocationOrder)
    state.results.push({ type: 'incomplete', value: undefined })

    try {
      const action = resolveBehavior(mock, this, args) ?? oneTimeImplementations.shift() ?? currentImplementation
      const result = action && Reflect.apply(action, this, args)

      state.results[index] = { type: 'return', value: result }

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
    } catch (error) {
      state.results[index] = { type: 'throw', value: error }

      throw error
    }
  }

  function configure(action: FunctionLike, once = false) {
    refreshAfterReset()

    if (once) oneTimeImplementations.push(action)
    else currentImplementation = action

    return mock
  }

  function reset() {
    callHistories.delete(mock)
    resetConditions(mock)
    version = -1
    refreshAfterReset()

    return mock
  }

  Object.defineProperty(mock, 'mock', { get: getCallHistory })
  Object.defineProperty(mock, 'length', { value: implementation?.length ?? 0 })
  mocks.add(mock)

  return Object.assign(mock, {
    _isMockFunction: true,
    getMockName() {
      refreshAfterReset()

      return name
    },
    getMockImplementation() {
      refreshAfterReset()

      return currentImplementation
    },
    mockName(label: string) {
      refreshAfterReset()
      name = label

      return mock
    },
    mockClear() {
      callHistories.delete(mock)

      return mock
    },
    mockReset: reset,
    mockRestore: () => {
      reset()
    },
    mockImplementation: (action: FunctionLike) => configure(action),
    mockImplementationOnce: (action: FunctionLike) => configure(action, true),
    mockReturnThis: () =>
      configure(function (this: unknown) {
        return this
      }),
    mockReturnValue: (value: unknown) => configure(() => value),
    mockReturnValueOnce: (value: unknown) => configure(() => value, true),
    mockResolvedValue: (value: unknown) => configure(() => Promise.resolve(value)),
    mockResolvedValueOnce: (value: unknown) => configure(() => Promise.resolve(value), true),
    mockRejectedValue: (reason: unknown) => configure(() => Promise.reject(reason)),
    mockRejectedValueOnce: (reason: unknown) => configure(() => Promise.reject(reason), true),
    withImplementation(action: FunctionLike, callback: () => unknown) {
      refreshAfterReset()
      const previous = currentImplementation
      const pending = oneTimeImplementations

      currentImplementation = action
      oneTimeImplementations = []

      function restore() {
        currentImplementation = previous
        oneTimeImplementations = pending
      }

      try {
        const result = callback()

        if (types.isPromise(result)) return result.then(() => undefined).finally(restore)
      } catch (error) {
        restore()

        throw error
      }

      restore()
    },
  })
}

export function spyOn<T extends object, K extends keyof T>(object: T, key: K, access: 'get'): Mock<() => T[K]>
export function spyOn<T extends object, K extends keyof T>(
  object: T,
  key: K,
  access: 'set',
): Mock<(value: T[K]) => void>
export function spyOn<T extends object, K extends keyof T>(object: T, key: K): Mock<Extract<T[K], FunctionLike>>
export function spyOn(object: object, key: PropertyKey, access?: 'get' | 'set') {
  const own = Object.getOwnPropertyDescriptor(object, key)
  let descriptor = own

  for (let parent = Object.getPrototypeOf(object); !descriptor && parent; parent = Object.getPrototypeOf(parent)) {
    descriptor = Object.getOwnPropertyDescriptor(parent, key)
  }

  if (!descriptor) throw new TypeError(`Property ${String(key)} does not exist`)

  const original = access ? descriptor[access] : Reflect.get(object, key)

  if (isMockFunction(original)) return original
  if (typeof original !== 'function') throw new TypeError(`Expected ${String(key)} to be a function`)

  const spy = fn(function (this: unknown, ...args: unknown[]) {
    return Reflect.apply(original, this, args)
  })
  const slot = access ?? (descriptor.get ? 'get' : 'value')
  const replacement = !access && descriptor.get ? () => spy : spy

  Object.defineProperty(object, key, { ...descriptor, configurable: own?.configurable ?? true, [slot]: replacement })

  function restore() {
    const installed = Object.getOwnPropertyDescriptor(object, key)

    // A timer or another spy may already have replaced this property.
    if (installed?.[slot] === replacement) {
      if (own) Object.defineProperty(object, key, { ...installed, [slot]: own[slot] })
      else if (!Reflect.deleteProperty(object, key)) throw new TypeError(`Cannot restore ${String(key)}`)
    }

    restoreCallbacks.delete(restore)
  }

  restoreCallbacks.add(restore)
  spy.mockRestore = () => {
    spy.mockReset()
    restore()
  }

  return spy
}
