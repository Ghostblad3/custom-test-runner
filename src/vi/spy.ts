import { types } from 'node:util'
import { resetConditions, resolveBehavior } from '../conditions.js'

export type FunctionLike = (...args: never[]) => unknown
type Callable = (...args: unknown[]) => unknown
type Constructor = abstract new (...args: never[]) => object
type Result<T> = { type: 'return'; value: T } | { type: 'throw'; value: unknown } | { type: 'incomplete'; value: undefined }

interface History<T extends FunctionLike> {
  calls: Parameters<T>[]
  lastCall?: Parameters<T>
  contexts: ThisParameterType<T>[]
  instances: ReturnType<T>[]
  invocationCallOrder: number[]
  results: Result<ReturnType<T>>[]
}

export interface MockInstance<T extends FunctionLike = Callable> {
  readonly _isMockFunction: true
  readonly mock: History<T>
  getMockName(): string
  getMockImplementation(): T | undefined
  mockName(name: string): this
  mockClear(): this
  mockReset(): this
  mockRestore(): void
  mockImplementation(implementation: T): this
  mockImplementationOnce(implementation: T): this
  mockReturnThis(): this
  mockReturnValue(value: ReturnType<T>): this
  mockReturnValueOnce(value: ReturnType<T>): this
  mockResolvedValue(value: Awaited<ReturnType<T>>): this
  mockResolvedValueOnce(value: Awaited<ReturnType<T>>): this
  mockRejectedValue(reason: unknown): this
  mockRejectedValueOnce(reason: unknown): this
  withImplementation(implementation: T, callback: () => Promise<unknown>): Promise<void>
  withImplementation(implementation: T, callback: () => void): void
}

export interface Mock<T extends FunctionLike = Callable> extends MockInstance<T> {
  (...args: Parameters<T>): ReturnType<T>
  new (...args: Parameters<T>): ReturnType<T>
}

export type MockedFunction<T extends FunctionLike> = T & MockInstance<T>
export type MockedClass<T extends Constructor> = T & MockInstance<(...args: ConstructorParameters<T>) => InstanceType<T>>
export type MockedObject<T extends object> = { [K in keyof T]: Mocked<T[K]> } & T
export type Mocked<T> = T extends Constructor ? MockedClass<T> : T extends FunctionLike ? MockedFunction<T> : T extends object ? MockedObject<T> : T

export function mocked<T>(value: T, options?: { shallow?: false }): Mocked<T>
export function mocked<T>(value: T, options: { shallow: true }): T extends FunctionLike ? MockedFunction<T> : { [K in keyof T]: T[K] extends FunctionLike ? MockedFunction<T[K]> : T[K] }
export function mocked(value: unknown) {
  return value
}

export const settled = new WeakMap<object, { type: 'fulfilled' | 'rejected'; value: unknown }>()
const mocks = new WeakSet<object>()
const restorers = new Set<() => void>()
let histories = new WeakMap<object, History<Callable>>()
let generation = 0
let order = 0

export function isMockFunction(value: unknown): value is Mock {
  return typeof value === 'function' && mocks.has(value)
}

export function clearAllMocks() {
  histories = new WeakMap()
}

export function resetAllMocks() {
  clearAllMocks()
  resetConditions()
  generation++
}

export function restoreAllMocks() {
  const pending = Array.from(restorers)

  for (let i = pending.length - 1; i >= 0; i--) pending[i]()
}

export function fn<T extends FunctionLike = Callable>(implementation?: T): Mock<T>
export function fn(implementation?: FunctionLike): FunctionLike {
  let version = generation
  let current = implementation
  let queue: FunctionLike[] = []
  let name = 'jest.fn()'

  function refresh() {
    if (version !== generation) {
      version = generation
      // As in Vitest 3+, a reset returns to the implementation given to vi.fn(), not to nothing.
      current = implementation
      queue = []
      name = 'jest.fn()'
    }
  }

  function history(): History<Callable> {
    let state = histories.get(mock)

    if (!state) {
      state = { calls: [], contexts: [], instances: [], results: [], invocationCallOrder: [] }
      histories.set(mock, state)
    }

    return state
  }

  function mock(this: unknown, ...args: unknown[]) {
    refresh()
    const state = history()
    const index = state.calls.length

    state.calls.push(args)
    state.lastCall = args
    state.contexts.push(this)
    state.instances.push(this)
    state.invocationCallOrder.push(++order)
    state.results.push({ type: 'incomplete', value: undefined })

    try {
      const action = resolveBehavior(mock, this, args) ?? queue.shift() ?? current
      const result = action && Reflect.apply(action, this, args)

      state.results[index] = { type: 'return', value: result }

      if (types.isPromise(result) && !settled.has(result)) {
        result.then(
          value => { settled.set(result, { type: 'fulfilled', value }) },
          value => { settled.set(result, { type: 'rejected', value }) },
        )
      }

      return result
    } catch (error) {
      state.results[index] = { type: 'throw', value: error }

      throw error
    }
  }

  function configure(action: FunctionLike, once = false) {
    refresh()

    if (once) queue.push(action)
    else current = action

    return mock
  }

  function reset() {
    histories.delete(mock)
    resetConditions(mock)
    version = -1
    refresh()

    return mock
  }

  Object.defineProperty(mock, 'mock', { get: history })
  Object.defineProperty(mock, 'length', { value: implementation?.length ?? 0 })
  mocks.add(mock)

  return Object.assign(mock, {
    _isMockFunction: true,
    getMockName() {
      refresh()

      return name
    },
    getMockImplementation() {
      refresh()

      return current
    },
    mockName(label: string) {
      refresh()
      name = label

      return mock
    },
    mockClear() {
      histories.delete(mock)

      return mock
    },
    mockReset: reset,
    mockRestore: () => { reset() },
    mockImplementation: (action: FunctionLike) => configure(action),
    mockImplementationOnce: (action: FunctionLike) => configure(action, true),
    mockReturnThis: () => configure(function (this: unknown) { return this }),
    mockReturnValue: (value: unknown) => configure(() => value),
    mockReturnValueOnce: (value: unknown) => configure(() => value, true),
    mockResolvedValue: (value: unknown) => configure(() => Promise.resolve(value)),
    mockResolvedValueOnce: (value: unknown) => configure(() => Promise.resolve(value), true),
    mockRejectedValue: (reason: unknown) => configure(() => Promise.reject(reason)),
    mockRejectedValueOnce: (reason: unknown) => configure(() => Promise.reject(reason), true),
    withImplementation(action: FunctionLike, callback: () => unknown) {
      refresh()
      const previous = current
      const pending = queue

      current = action
      queue = []

      function restore() {
        current = previous
        queue = pending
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
export function spyOn<T extends object, K extends keyof T>(object: T, key: K, access: 'set'): Mock<(value: T[K]) => void>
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

    restorers.delete(restore)
  }

  restorers.add(restore)
  spy.mockRestore = () => {
    spy.mockReset()
    restore()
  }

  return spy
}
