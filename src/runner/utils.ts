import { format, types } from 'node:util';

const realSetTimeout = globalThis.setTimeout;
const realClearTimeout = globalThis.clearTimeout;

/**
 * Runs work with a real timer so fake timers cannot disable runner timeouts.
 * @param callback Work to invoke and await.
 * @param timeout Maximum duration in milliseconds.
 * @param label Name included in timeout errors.
 * @returns The callback's resolved value.
 * @throws If the callback rejects or the timeout expires.
 */
export async function within<T>(callback: () => T, timeout: number, label: string): Promise<Awaited<T>> {
  let timer: ReturnType<typeof setTimeout> | undefined;

  try {
    return await Promise.race([
      Promise.resolve().then(callback),
      new Promise<never>((_, reject) => {
        timer = realSetTimeout(() => reject(new Error(`${label} timed out after ${timeout} ms`)), timeout);
      }),
    ]);
  } finally {
    if (timer !== undefined) realClearTimeout(timer);
  }
}

/**
 * Converts thrown values into stable, readable test output.
 * @param error Thrown value to format.
 * @returns Stack or message for native errors, otherwise Node's inspected representation.
 */
export function errorText(error: unknown): string {
  return types.isNativeError(error) ? (error.stack ?? error.message) : format('%o', error);
}
