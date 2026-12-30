import { type Clock, install, withGlobal } from '@sinonjs/fake-timers';
import { syncBuiltinESMExports } from 'node:module';

type TimerOptions = NonNullable<Parameters<typeof install>[0]>;
type FakeMethod = NonNullable<TimerOptions['toFake']>[number];

export type FakeTimersOptions = TimerOptions & {
  toNotFake?: FakeMethod[];
  fakeNodeBuiltins?: boolean;
};

const realDate = Date;
let timers: ReturnType<typeof install> | undefined;
let timersPatchNodeBuiltins = false;

/**
 * Returns the installed clock or explains how to enable one.
 * @returns The active fake timer clock.
 * @throws If fake timers are not enabled.
 */
function clock(): Clock {
  if (!timers) {
    throw new Error('Fake timers are not enabled. Call vi.useFakeTimers() first.');
  }

  return timers;
}

/**
 * Advances the fake clock when enabled; real polling timers remain independent.
 * @param milliseconds Amount of fake time to advance.
 * @returns Nothing; does nothing when fake timers are disabled.
 */
export function advanceFakeTime(milliseconds: number): void {
  timers?.tick(milliseconds);
}

/**
 * Creates the timer operations consumed by the chainable `vi` facade.
 * @returns Timer controls for installing, advancing, inspecting, and clearing fake timers.
 */
export function createTimerApi() {
  return {
    /**
     * Replaces selected global timer APIs with a controllable fake clock.
     * @param options Settings that control this operation.
     * @returns Nothing.
     */
    useFakeTimers(options?: FakeTimersOptions): void {
      if (!timers) {
        const { toFake, toNotFake, fakeNodeBuiltins = false, now = realDate.now(), ...rest } = options ?? {};

        if (toFake && toNotFake) {
          throw new TypeError('toFake and toNotFake cannot be used together');
        }

        const timerConfig = toFake
          ? { ...rest, now, toFake }
          : {
              ...rest,
              now,
              toNotFake: [...new Set<FakeMethod>(['nextTick', 'queueMicrotask', ...(toNotFake ?? [])])],
            };
        // React and other libraries may schedule through node:timers rather than globals.
        const installTimers = fakeNodeBuiltins ? install : withGlobal(new Proxy(globalThis, {})).install;

        timers = installTimers(timerConfig);
        timersPatchNodeBuiltins = fakeNodeBuiltins;

        if (timersPatchNodeBuiltins) {
          syncBuiltinESMExports();
        }
      }
    },
    /**
     * Restores native timer APIs.
     * @returns Nothing.
     */
    useRealTimers(): void {
      timers?.uninstall();
      timers = undefined;

      if (timersPatchNodeBuiltins) {
        syncBuiltinESMExports();
      }

      timersPatchNodeBuiltins = false;
    },
    /** Reports whether fake timers are currently installed. */
    isFakeTimers: () => timers !== undefined,
    /** Returns the current native system time. */
    getRealSystemTime: () => realDate.now(),
    /** Returns the fake clock time, or null when fake timers are disabled. */
    getMockedSystemTime: () => (timers ? new realDate(timers.now) : null),
    /** Sets the fake system time. */
    /**
     * set system time.
     * @param now Time value to set, as a timestamp or Date.
     * @returns Returns nothing.
     */
    setSystemTime: (now: number | Date = realDate.now()) => clock().setSystemTime(now),
    /** Returns the number of pending fake timers. */
    getTimerCount: () => clock().countTimers(),
    /**
     * Runs all pending timers and microtasks.
     * @returns Nothing.
     */
    runAllTimers(): void {
      clock().runAll();
    },
    /**
     * Runs all pending timers and awaits asynchronous timer callbacks.
     * @returns The Promise<void> produced by runAllTimersAsync.
     */
    async runAllTimersAsync(): Promise<void> {
      await clock().runAllAsync();
    },
    /**
     * Advances the fake clock by a duration in milliseconds.
     * @param ms Duration in milliseconds.
     * @returns Nothing.
     */
    advanceTimersByTime(ms: number): void {
      clock().tick(ms);
    },
    /**
     * Advances the fake clock and awaits asynchronous timer callbacks.
     * @param ms Duration in milliseconds.
     * @returns The Promise<void> produced by advanceTimersByTimeAsync.
     */
    async advanceTimersByTimeAsync(ms: number): Promise<void> {
      await clock().tickAsync(ms);
    },
    /**
     * Runs the next pending timer.
     * @returns Nothing.
     */
    advanceTimersToNextTimer(): void {
      clock().next();
    },
    /**
     * Runs the next pending timer and awaits asynchronous callbacks.
     * @returns The Promise<void> produced by advanceTimersToNextTimerAsync.
     */
    async advanceTimersToNextTimerAsync(): Promise<void> {
      await clock().nextAsync();
    },
    /**
     * Runs pending timers through the last currently scheduled timer.
     * @returns Nothing.
     */
    runOnlyPendingTimers(): void {
      clock().runToLast();
    },
    /**
     * Runs pending timers through the last scheduled timer and awaits async callbacks.
     * @returns The Promise<void> produced by runOnlyPendingTimersAsync.
     */
    async runOnlyPendingTimersAsync(): Promise<void> {
      await clock().runToLastAsync();
    },
    /**
     * Runs pending microtasks without advancing the clock.
     * @returns Nothing.
     */
    runAllTicks(): void {
      clock().runMicrotasks();
    },
    /**
     * Clears pending timers and resets the fake clock.
     * @returns Nothing.
     */
    clearAllTimers(): void {
      clock().reset();
    },
  };
}
