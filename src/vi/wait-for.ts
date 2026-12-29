export interface WaitForOptions {
  interval?: number
  timeout?: number
  message?: string
}

// Capture native timers before tests can replace globals with a fake clock.
const realSetTimeout = globalThis.setTimeout
const realClearTimeout = globalThis.clearTimeout
const realSetInterval = globalThis.setInterval
const realClearInterval = globalThis.clearInterval

/** Repeatedly checks a callback using real polling timers, optionally advancing a fake clock. */
export function waitForResult<T>(
  callback: () => T,
  options: WaitForOptions,
  advanceClock = true,
  advance: (milliseconds: number) => void = () => {},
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
        if (advanceClock) advance(interval)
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

      const detail =
        message && advanceClock && last?.error instanceof Error
          ? `${message}: ${last.error.message}`
          : (message ?? `Callback did not succeed within ${timeout} ms`)

      reject(new Error(detail, { cause: last?.error }))
    }, timeout)
    checks = realSetInterval(check, interval)
  }).finally(() => {
    realClearTimeout(watchdog)
    realClearInterval(checks)
  })
}
