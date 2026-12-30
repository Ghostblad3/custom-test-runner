import { collect } from './collection.js';
import type { Mode, TestCallback, TestContext, TestOptions } from './types.js';
import { formatTitle } from './each.js';
import { modifiers } from './modifiers.js';

/**
 * Creates a test registration function for the requested execution mode.
 * @param mode Run, skip, only, or todo mode for registered tests.
 * @returns A test registrar with callback-first/options-first overloads and row support.
 */
function registerTest(mode: Mode) {
  /**
   * Registers a test with either callback-first or options-first arguments.
   * @param name Display name for the test.
   * @param callbackOrOptions Test callback or options when using callback-first form.
   * @param optionsOrCallback Timeout/options or test callback when using options-first form.
   * @returns Nothing. Throws when a runnable test has no callback or its timeout/retry settings are invalid.
   * @param body Callback that declares or executes the test or suite.
   * @param options Settings that control this operation.
   */
  function register(name: string, body?: TestCallback, options?: number | TestOptions): void;
  /**
   * Registers a test with options before its callback.
   * @param name Name used to identify the test, option, or operation.
   * @param options Settings that control this operation.
   * @param body Callback that declares or executes the test or suite.
   * @returns Nothing.
   */
  function register(name: string, options: TestOptions, body: TestCallback): void;

  /**
   * Validates test settings and adds the test to the active suite.
   * @param name Name used to identify the test, option, or operation.
   * @param callbackOrOptions Test callback or test options in the supported registration form.
   * @param optionsOrCallback Test options or callback in the supported registration form.
   * @returns The value returned by this function (void).
   */
  function register(
    name: string,
    callbackOrOptions?: TestCallback | TestOptions,
    optionsOrCallback?: TestCallback | TestOptions | number,
  ) {
    const body = typeof optionsOrCallback === 'function' ? optionsOrCallback : callbackOrOptions;
    const options = typeof optionsOrCallback === 'function' ? callbackOrOptions : optionsOrCallback;

    if (typeof body !== 'function' && mode !== 'todo' && mode !== 'skip') {
      throw new TypeError(`Missing test callback: ${name}`);
    }

    const timeout = typeof options === 'number' ? options : typeof options === 'object' ? options.timeout : undefined;
    const retries = (typeof options === 'object' ? options.retry : undefined) ?? 0;

    if (!Number.isSafeInteger(retries) || retries < 0) {
      throw new RangeError(`Invalid retry count: ${name}`);
    }
    if (timeout !== undefined && (!Number.isFinite(timeout) || timeout < 0)) {
      throw new RangeError(`Invalid test timeout: ${name}`);
    }

    const parent = collect();

    parent.children.push({
      kind: 'test',
      name,
      mode,
      body: typeof body === 'function' ? body : undefined,
      timeout,
      retries,
      parent,
    });
  }

  return Object.assign(register, {
    /**
     * Registers one test for each row and passes that row to its callback.
     * @param rows Data values used to create individual tests.
     * @returns A registrar that names each row and calls the body with its value and test context.
     */
    for<T>(rows: readonly T[]) {
      return (name: string, body: (row: T, context: TestContext) => unknown, options?: number | TestOptions) => {
        for (let index = 0, n = rows.length; index < n; index++) {
          const row = rows[index];

          register(formatTitle(name, [row], index), (context) => body(row, context), options);
        }
      };
    },
  });
}

/** Registers tests and exposes the `it` alias. */
export const test = modifiers(registerTest);
export const it = test;
