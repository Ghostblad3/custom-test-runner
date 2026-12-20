import type { Clock } from '@sinonjs/fake-timers'
import { syncBuiltinESMExports } from 'node:module'
import { install, withGlobal } from '@sinonjs/fake-timers'

type TimerOptions = NonNullable<Parameters<typeof install>[0]>
type FakeMethod = NonNullable<TimerOptions['toFake']>[number]

export type FakeTimersOptions = TimerOptions & {
  toNotFake?: FakeMethod[]
  fakeNodeBuiltins?: boolean
}

const realDate = Date
let timers: ReturnType<typeof install> | undefined
let timersPatchNodeBuiltins = false

/** Returns the installed clock or explains how to enable one. */
function clock(): Clock {
  if (!timers) throw new Error('Fake timers are not enabled. Call vi.useFakeTimers() first.')

  return timers
}

/** Advances the fake clock when enabled; real polling timers remain independent. */
export function advanceFakeTime(milliseconds: number): void {
  timers?.tick(milliseconds)
}

/** Creates the timer operations consumed by the chainable `vi` facade. */
export function createTimerApi() {
  return {
    useFakeTimers(options?: FakeTimersOptions): void {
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
        // React and other libraries may schedule through node:timers rather than globals.
        const installTimers = fakeNodeBuiltins
          ? install
          : withGlobal(new Proxy(globalThis, {})).install

        timers = installTimers(timerConfig)
        timersPatchNodeBuiltins = fakeNodeBuiltins

        if (timersPatchNodeBuiltins) syncBuiltinESMExports()
      }
    },
    useRealTimers(): void {
      timers?.uninstall()
      timers = undefined

      if (timersPatchNodeBuiltins) syncBuiltinESMExports()

      timersPatchNodeBuiltins = false
    },
    isFakeTimers: () => timers !== undefined,
    getRealSystemTime: () => realDate.now(),
    getMockedSystemTime: () => (timers ? new realDate(timers.now) : null),
    setSystemTime: (now: number | Date = realDate.now()) => clock().setSystemTime(now),
    getTimerCount: () => clock().countTimers(),
    runAllTimers(): void {
      clock().runAll()
    },
    async runAllTimersAsync(): Promise<void> {
      await clock().runAllAsync()
    },
    advanceTimersByTime(ms: number): void {
      clock().tick(ms)
    },
    async advanceTimersByTimeAsync(ms: number): Promise<void> {
      await clock().tickAsync(ms)
    },
    advanceTimersToNextTimer(): void {
      clock().next()
    },
    async advanceTimersToNextTimerAsync(): Promise<void> {
      await clock().nextAsync()
    },
    runOnlyPendingTimers(): void {
      clock().runToLast()
    },
    async runOnlyPendingTimersAsync(): Promise<void> {
      await clock().runToLastAsync()
    },
    runAllTicks(): void {
      clock().runMicrotasks()
    },
    clearAllTimers(): void {
      clock().reset()
    },
  }
}
