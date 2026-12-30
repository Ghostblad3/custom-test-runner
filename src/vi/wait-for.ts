/** Polling controls for `vi.waitFor`. */
export interface WaitForOptions {
  /** Delay between callback attempts, in milliseconds (default: 50). */
  interval?: number;
  /** Maximum polling duration, in milliseconds (default: 1000). */
  timeout?: number;
  /** Message used when polling times out. */
  message?: string;
}

// Capture native timers before tests can replace globals with a fake clock.
const realSetTimeout = globalThis.setTimeout;
const realClearTimeout = globalThis.clearTimeout;
const realSetInterval = globalThis.setInterval;
const realClearInterval = globalThis.clearInterval;

/**
 * Repeatedly checks a callback using real polling timers, optionally advancing a fake clock.
 * @param callback Attempted until it resolves or the polling timeout expires.
 * @param options Poll interval, timeout, and optional timeout message.
 * @param advanceClock Whether to advance the fake clock by one interval per attempt.
 * @param advance Advances the fake clock when `advanceClock` is enabled.
 * @returns A promise for the callback's resolved value.
 * @throws {RangeError} If the polling interval or timeout is negative or not finite.
 */
export function waitForResult<T>(
  callback: () => T,
  options: WaitForOptions,
  advanceClock = true,
  advance: (milliseconds: number) => void = () => {},
): Promise<Awaited<T>> {
  const { interval = 50, timeout = 1000, message } = options;

  if (!Number.isFinite(interval) || interval < 0 || !Number.isFinite(timeout) || timeout < 0) {
    throw new RangeError('Polling interval and timeout must be non-negative finite numbers');
  }

  let watchdog: ReturnType<typeof setTimeout>;
  let checks: ReturnType<typeof setInterval>;

  return new Promise<Awaited<T>>((resolve, reject) => {
    let pending = false;
    let last: { error: unknown } | undefined;

    /**
     * Runs one callback attempt and records rejection for the timeout message.
     * @returns Nothing.
     */
    function check() {
      try {
        if (advanceClock) {
          advance(interval);
        }
      } catch (error) {
        reject(error);

        return;
      }

      if (pending) {
        return;
      }

      pending = true;

      try {
        // Each poll attempt settles the outer waitFor promise or records its error for the next attempt.
        void Promise.resolve(callback()).then(resolve, (error: unknown) => {
          last = { error };
          pending = false;
        });
      } catch (error) {
        last = { error };
        pending = false;
      }
    }

    check();
    watchdog = realSetTimeout(() => {
      if (message === undefined && last) {
        reject(last.error);

        return;
      }

      const detail =
        message && advanceClock && last?.error instanceof Error
          ? `${message}: ${last.error.message}`
          : (message ?? `Callback did not succeed within ${timeout} ms`);

      reject(new Error(detail, { cause: last?.error }));
    }, timeout);
    checks = realSetInterval(check, interval);
  }).finally(() => {
    realClearTimeout(watchdog);
    realClearInterval(checks);
  });
}
