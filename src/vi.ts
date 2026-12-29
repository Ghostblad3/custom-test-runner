import { types } from 'node:util'
import { fn, spyOn, isMockFunction, mocked, clearAllMocks, resetAllMocks, restoreAllMocks, settled, type FunctionLike, type Mock } from './vi/spy.js'
import { when } from './vi/conditions.js'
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

const stubbedGlobals = new Map<object, Map<PropertyKey, PropertyDescriptor | undefined>>()
let moduleMocks: ModuleMocks | undefined

export function resolvedResults(value: unknown) {
  if (!isMockFunction(value)) throw new TypeError('Expected a spy or mock function')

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

const absoluteFile = /^(?:file:\/\/|\/|[A-Za-z]:[\\/])/

function callerUrl() {
  // Read structured call sites instead of formatting a string. Formatting maps every frame through the source map and
  // runs the module runner's call-site wrapper, which was most of the cost. The caller is almost always within the
  // first few frames, so the stack is kept short.
  const { stackTraceLimit, prepareStackTrace } = Error

  try {
    Error.prepareStackTrace = (_error, sites) => sites

    for (const limit of [2, stackTraceLimit]) {
      Error.stackTraceLimit = limit

      const holder: { stack?: NodeJS.CallSite[] } = {}
      Error.captureStackTrace(holder, callerUrl)

      for (const site of holder.stack ?? []) {
        // Transformed modules report their path as the script name; getFileName() is null for them.
        const file = site.getScriptNameOrSourceURL() ?? site.getFileName()

        if (file && absoluteFile.test(file) && file !== import.meta.url && file !== import.meta.filename) return file
      }
    }
  } finally {
    Error.stackTraceLimit = stackTraceLimit
    Error.prepareStackTrace = prepareStackTrace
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
  isMockFunction,
  clearAllMocks() {
    clearAllMocks()

    return vi
  },
  resetAllMocks() {
    resetAllMocks()

    return vi
  },
  restoreAllMocks() {
    restoreAllMocks()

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
    if (!isMockFunction(mock))
      throw new TypeError('Expected a mock created by vi')

    return when(mock, options)
  },
  mocked,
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
