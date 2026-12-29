import { collect } from './collection.js'
import type { Mode, TestCallback, TestContext, TestOptions } from './types.js'
import { formatTitle } from './each.js'
import { modifiers } from './modifiers.js'

/** Creates a test registration function for the requested execution mode. */
function registerTest(mode: Mode) {
  function register(name: string, body?: TestCallback, options?: number | TestOptions): void
  function register(name: string, options: TestOptions, body: TestCallback): void

  function register(
    name: string,
    callbackOrOptions?: TestCallback | TestOptions,
    optionsOrCallback?: TestCallback | TestOptions | number,
  ) {
    const body = typeof optionsOrCallback === 'function' ? optionsOrCallback : callbackOrOptions
    const options = typeof optionsOrCallback === 'function' ? callbackOrOptions : optionsOrCallback

    if (typeof body !== 'function' && mode !== 'todo' && mode !== 'skip')
      throw new TypeError(`Missing test callback: ${name}`)

    const timeout = typeof options === 'number' ? options : typeof options === 'object' ? options.timeout : undefined
    const retries = (typeof options === 'object' ? options.retry : undefined) ?? 0

    if (!Number.isSafeInteger(retries) || retries < 0) throw new RangeError(`Invalid retry count: ${name}`)
    if (timeout !== undefined && (!Number.isFinite(timeout) || timeout < 0)) {
      throw new RangeError(`Invalid test timeout: ${name}`)
    }

    const parent = collect()

    parent.children.push({
      kind: 'test',
      name,
      mode,
      body: typeof body === 'function' ? body : undefined,
      timeout,
      retries,
      parent,
    })
  }

  return Object.assign(register, {
    for<T>(rows: readonly T[]) {
      return (name: string, body: (row: T, context: TestContext) => unknown, options?: number | TestOptions) => {
        for (let index = 0, n = rows.length; index < n; index++) {
          const row = rows[index]

          register(formatTitle(name, [row], index), (context) => body(row, context), options)
        }
      }
    },
  })
}

/** Registers tests and exposes the `it` alias. */
export const test = modifiers(registerTest)
export const it = test
