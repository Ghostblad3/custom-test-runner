import { format, types } from 'node:util';

/**
 * Converts thrown values into stable, readable test output.
 * @param error Thrown value to format.
 * @returns Stack or message for native errors, otherwise Node's inspected representation.
 */
export function errorText(error: unknown): string {
  return types.isNativeError(error) ? (error.stack ?? error.message) : format('%o', error);
}
