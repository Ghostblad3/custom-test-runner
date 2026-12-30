import { inspect } from 'node:util';
import { equals, subset } from './equality.js';
import { isMockFunction } from '../vi/spy.js';
import type { MatcherContext } from './runtime.js';

/**
 * Builds the result object consumed by a core matcher.
 * @param pass Whether the assertion succeeds.
 * @param received The value shown in failure output.
 * @param name The matcher phrase used in failure output.
 * @param expected Optional expected value shown in failure output.
 * @returns A matcher result with a lazily formatted failure message.
 */
function matcherResult(pass: boolean, received: unknown, name: string, expected?: unknown) {
  return {
    pass,
    message: () =>
      `Expected ${inspect(received)} ${pass ? 'not ' : ''}${name}${expected === undefined ? '' : ` ${inspect(expected)}`}`,
  };
}

/**
 * Checks whether text contains a string pattern or matches a regular expression.
 * @param text The text to inspect.
 * @param pattern A substring or regular expression to match.
 * @returns Whether the pattern matches the text.
 */
function matches(text: string, pattern: RegExp | string): boolean {
  return typeof pattern === 'string' ? text.includes(pattern) : new RegExp(pattern).test(text);
}

/**
 * Returns mock state after verifying that the value is a mock function.
 * @param value The value expected to be a mock function.
 * @returns The mock's recorded calls and results.
 * @throws TypeError If the value is not a mock function.
 */
function mockState(value: unknown) {
  if (!isMockFunction(value)) {
    throw new TypeError('Expected a spy or mock function');
  }

  return value.mock;
}

/**
 * Converts a one based call number to the array index used by mock results.
 * @param n The positive, one based call number.
 * @returns The zero based array index.
 * @throws RangeError If the call number is not a positive safe integer.
 */
function zeroBasedCallIndex(n: number): number {
  if (!Number.isSafeInteger(n) || n < 1) {
    throw new RangeError('Call index must be a positive integer');
  }

  return n - 1;
}

/**
 * Checks whether a mock received the arguments at any call or at one selected index.
 * @param value The mock function to inspect.
 * @param args The expected call arguments.
 * @param index Optional zero based call index; negative indexes count from the end.
 * @returns A matcher result describing whether the call matched.
 */
function calledWith(value: unknown, args: unknown[], index?: number) {
  const { calls } = mockState(value);
  /**
   * match.
   * @param call Call expression being rewritten or inspected.
   * @returns The value produced by this function.
   */
  const match = (call?: unknown[]) => call?.length === args.length && equals(call, args);
  const pass = index === undefined ? calls.some(match) : match(calls.at(index));

  return matcherResult(pass, calls, 'to have been called with', args);
}

/**
 * Checks whether a mock returned the expected value at any call or selected index.
 * @param value The mock function to inspect.
 * @param expected The expected returned value.
 * @param index Optional zero based result index; negative indexes count from the end.
 * @returns A matcher result describing whether a return value matched.
 */
function returnedWith(value: unknown, expected: unknown, index?: number) {
  const { results } = mockState(value);
  /**
   * match.
   * @param entry Suite or test entry being processed.
   * @returns The value produced by this function.
   */
  const match = (entry?: (typeof results)[number]) => entry?.type === 'return' && equals(entry.value, expected);

  return matcherResult(
    index === undefined ? results.some(match) : match(results.at(index)),
    results,
    'to have returned',
    expected,
  );
}

/**
 * Tests numeric closeness using half of the requested decimal unit as the tolerance.
 * @param value The actual number.
 * @param expected The expected number.
 * @param precision Number of decimal places used to set the tolerance; defaults to 2.
 * @returns Whether the numbers are equal or differ by less than half the precision unit.
 */
export function closeTo(value: number, expected: number, precision = 2): boolean {
  return value === expected || Math.abs(value - expected) < 0.5 * 10 ** -precision;
}

export const coreMatchers = {
  /**
   * to be.
   * @param a Received value being checked.
   * @param b Expected value or matcher argument.
   * @returns Returns a value of type { pass: boolean; message: () => string; }.
   */
  toBe: (a: unknown, b: unknown) => matcherResult(Object.is(a, b), a, 'to be', b),
  /**
   * to equal.
   * @param a Received value being checked.
   * @param b Expected value or matcher argument.
   * @returns Returns a value of type { pass: boolean; message: () => string; }.
   */
  toEqual: (a: unknown, b: unknown) => matcherResult(equals(a, b), a, 'to equal', b),
  /**
   * to strict equal.
   * @param a Received value being checked.
   * @param b Expected value or matcher argument.
   * @returns Returns a value of type { pass: boolean; message: () => string; }.
   */
  toStrictEqual: (a: unknown, b: unknown) => matcherResult(equals(a, b, undefined, true), a, 'to strictly equal', b),
  /**
   * to be null.
   * @param a Received value being checked.
   * @returns Returns a value of type { pass: boolean; message: () => string; }.
   */
  toBeNull: (a: unknown) => matcherResult(a === null, a, 'to be null'),
  /**
   * to be na n.
   * @param a Received value being checked.
   * @returns Returns a value of type { pass: boolean; message: () => string; }.
   */
  toBeNaN: (a: unknown) => matcherResult(Number.isNaN(a), a, 'to be NaN'),
  /**
   * to be truthy.
   * @param a Received value being checked.
   * @returns Returns a value of type { pass: boolean; message: () => string; }.
   */
  toBeTruthy: (a: unknown) => matcherResult(!!a, a, 'to be truthy'),
  /**
   * to be falsy.
   * @param a Received value being checked.
   * @returns Returns a value of type { pass: boolean; message: () => string; }.
   */
  toBeFalsy: (a: unknown) => matcherResult(!a, a, 'to be falsy'),
  /**
   * to be defined.
   * @param a Received value being checked.
   * @returns Returns a value of type { pass: boolean; message: () => string; }.
   */
  toBeDefined: (a: unknown) => matcherResult(a !== undefined, a, 'to be defined'),
  /**
   * to be undefined.
   * @param a Received value being checked.
   * @returns Returns a value of type { pass: boolean; message: () => string; }.
   */
  toBeUndefined: (a: unknown) => matcherResult(a === undefined, a, 'to be undefined'),
  /**
   * to be instance of.
   * @param a Received value being checked.
   * @param b Expected value or matcher argument.
   * @returns Returns a value of type { pass: boolean; message: () => string; }.
   */
  toBeInstanceOf: (a: unknown, b: Function) => matcherResult(a instanceof b, a, 'to be an instance of', b),
  /**
   * to be close to.
   * @param a Received value being checked.
   * @param b Expected value or matcher argument.
   * @param precision Number of decimal places used for comparison.
   * @returns Returns a value of type { pass: boolean; message: () => string; }.
   */
  toBeCloseTo: (a: number, b: number, precision?: number) =>
    matcherResult(closeTo(a, b, precision), a, 'to be close to', b),
  /**
   * to be greater than.
   * @param a Received value being checked.
   * @param b Expected value or matcher argument.
   * @returns Returns a value of type { pass: boolean; message: () => string; }.
   */
  toBeGreaterThan: (a: number | bigint, b: number | bigint) => matcherResult(a > b, a, 'to be greater than', b),
  /**
   * to be greater than or equal.
   * @param a Received value being checked.
   * @param b Expected value or matcher argument.
   * @returns Returns a value of type { pass: boolean; message: () => string; }.
   */
  toBeGreaterThanOrEqual: (a: number | bigint, b: number | bigint) => matcherResult(a >= b, a, 'to be at least', b),
  /**
   * to be less than.
   * @param a Received value being checked.
   * @param b Expected value or matcher argument.
   * @returns Returns a value of type { pass: boolean; message: () => string; }.
   */
  toBeLessThan: (a: number | bigint, b: number | bigint) => matcherResult(a < b, a, 'to be less than', b),
  /**
   * to be less than or equal.
   * @param a Received value being checked.
   * @param b Expected value or matcher argument.
   * @returns Returns a value of type { pass: boolean; message: () => string; }.
   */
  toBeLessThanOrEqual: (a: number | bigint, b: number | bigint) => matcherResult(a <= b, a, 'to be at most', b),
  /**
   * to have length.
   * @param a Received value being checked.
   * @param b Expected value or matcher argument.
   * @returns Returns a value of type { pass: boolean; message: () => string; }.
   */
  toHaveLength: (a: { length: number }, b: number) => matcherResult(a.length === b, a, 'to have length', b),
  /**
   * to match object.
   * @param a Received value being checked.
   * @param b Expected value or matcher argument.
   * @returns Returns a value of type { pass: boolean; message: () => string; }.
   */
  toMatchObject: (a: unknown, b: object) => matcherResult(subset(a, b), a, 'to match', b),
  /**
   * Matches a string against a substring or regular expression.
   * @param a Received value being checked.
   * @param pattern Pattern used to match the input.
   * @returns The value returned by this function ({ pass: boolean; message: () => string; }).
   */
  toMatch(a: string, pattern: string | RegExp) {
    if (typeof a !== 'string') {
      throw new TypeError('Expected a string');
    }

    return matcherResult(matches(a, pattern), a, 'to match', pattern);
  },
  /**
   * Checks whether an iterable contains an item by identity.
   * @param a Received value being checked.
   * @param b Expected value or matcher argument.
   * @returns The value returned by this function ({ pass: boolean; message: () => string; }).
   */
  toContain(a: Iterable<unknown>, b: unknown) {
    const pass = typeof a === 'string' ? typeof b === 'string' && a.includes(b) : Array.from(a).indexOf(b) !== -1;

    return matcherResult(pass, a, 'to contain', b);
  },
  /**
   * Checks whether an iterable contains a deeply equal item.
   * @param a Received value being checked.
   * @param b Expected value or matcher argument.
   * @returns The value returned by this function ({ pass: boolean; message: () => string; }).
   */
  toContainEqual(a: Iterable<unknown>, b: unknown) {
    return matcherResult(
      Array.from(a).some((item) => equals(item, b)),
      a,
      'to contain an item equal to',
      b,
    );
  },
  /**
   * Checks for a property path and optionally compares its value.
   * @param a Received value being checked.
   * @param path Filesystem path to inspect or load.
   * @param expected Expected value used for comparison.
   * @returns The value returned by this function ({ pass: boolean; message: () => string; }).
   */
  toHaveProperty(a: unknown, path: string | readonly (string | number)[], ...expected: [unknown?]) {
    const parts =
      typeof path === 'string'
        ? path
            .replace(/\[(\d+)\]/g, '.$1')
            .replace(/^\./, '')
            .split('.')
        : path;
    let value = a;

    for (let i = 0, n = parts.length; i < n; i++) {
      if (value == null || !Reflect.has(Object(value), parts[i])) {
        return matcherResult(false, a, 'to have property', path);
      }

      value = Reflect.get(Object(value), parts[i]);
    }

    return matcherResult(!expected.length || equals(value, expected[0]), a, 'to have property', path);
  },
  /**
   * Checks whether a function throws or a promise rejects with the expected value.
   * @param this Receiver value used as the function context.
   * @param actual Received value being checked.
   * @param expected Expected value used for comparison.
   * @returns The value returned by this function ({ pass: boolean; message: () => string; }).
   */
  toThrow(this: MatcherContext, actual: unknown, expected?: unknown) {
    let error = actual;

    if (this.promise !== 'rejects') {
      if (typeof actual !== 'function') {
        throw new TypeError('Expected a function');
      }

      try {
        actual();

        return matcherResult(false, actual, 'to throw', expected);
      } catch (caught) {
        error = caught;
      }
    }

    const message = error instanceof Error ? error.message : String(error);
    const pass =
      expected === undefined ||
      (typeof expected === 'string' || expected instanceof RegExp
        ? matches(message, expected)
        : typeof expected === 'function'
          ? error instanceof expected
          : equals(error, expected));

    return matcherResult(pass, error, 'to match thrown error', expected);
  },
  /**
   * Checks whether a mock has at least one recorded call.
   * @param value Value being processed.
   * @returns The value returned by this function ({ pass: boolean; message: () => string; }).
   */
  toHaveBeenCalled(value: unknown) {
    return matcherResult(mockState(value).calls.length > 0, value, 'to have been called');
  },
  /**
   * Checks the total number of calls recorded by a mock.
   * @param value Value being processed.
   * @param count Expected number of calls or results.
   * @returns The value returned by this function ({ pass: boolean; message: () => string; }).
   */
  toHaveBeenCalledTimes(value: unknown, count: number) {
    const calls = mockState(value).calls.length;

    return matcherResult(calls === count, calls, 'to equal call count', count);
  },
  /**
   * to have been called with.
   * @param value Value being processed.
   * @param args Arguments supplied to the function or mock call.
   * @returns Returns a value of type { pass: boolean; message: () => string; }.
   */
  toHaveBeenCalledWith: (value: unknown, ...args: unknown[]) => calledWith(value, args),
  /**
   * to have been last called with.
   * @param value Value being processed.
   * @param args Arguments supplied to the function or mock call.
   * @returns Returns a value of type { pass: boolean; message: () => string; }.
   */
  toHaveBeenLastCalledWith: (value: unknown, ...args: unknown[]) => calledWith(value, args, -1),
  /**
   * to have been nth called with.
   * @param value Value being processed.
   * @param n One-based count or index used by this operation.
   * @param args Arguments supplied to the function or mock call.
   * @returns Returns a value of type { pass: boolean; message: () => string; }.
   */
  toHaveBeenNthCalledWith: (value: unknown, n: number, ...args: unknown[]) =>
    calledWith(value, args, zeroBasedCallIndex(n)),
  /**
   * Checks whether a mock returned from at least one call.
   * @param value Value being processed.
   * @returns The value returned by this function ({ pass: boolean; message: () => string; }).
   */
  toHaveReturned(value: unknown) {
    return matcherResult(
      mockState(value).results.some((item) => item.type === 'return'),
      value,
      'to have returned',
    );
  },
  /**
   * Checks how many calls returned normally.
   * @param value Value being processed.
   * @param count Expected number of calls or results.
   * @returns The value returned by this function ({ pass: boolean; message: () => string; }).
   */
  toHaveReturnedTimes(value: unknown, count: number) {
    const returns = mockState(value).results.reduce((total, item) => total + (item.type === 'return' ? 1 : 0), 0);

    return matcherResult(returns === count, returns, 'to equal return count', count);
  },
  /**
   * to have returned with.
   * @param value Value being processed.
   * @param expected Expected value used for comparison.
   * @returns Returns a value of type { pass: boolean; message: () => string; }.
   */
  toHaveReturnedWith: (value: unknown, expected: unknown) => returnedWith(value, expected),
  /**
   * to have last returned with.
   * @param value Value being processed.
   * @param expected Expected value used for comparison.
   * @returns Returns a value of type { pass: boolean; message: () => string; }.
   */
  toHaveLastReturnedWith: (value: unknown, expected: unknown) => returnedWith(value, expected, -1),
  /**
   * to have nth returned with.
   * @param value Value being processed.
   * @param n One-based count or index used by this operation.
   * @param expected Expected value used for comparison.
   * @returns Returns a value of type { pass: boolean; message: () => string; }.
   */
  toHaveNthReturnedWith: (value: unknown, n: number, expected: unknown) =>
    returnedWith(value, expected, zeroBasedCallIndex(n)),
};
