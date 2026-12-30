import { Assertion, util } from 'chai';
import { assertionApi, invokeMatcher } from './runtime.js';
import type { coreMatchers } from './core.js';
import { mockExhausted } from '../vi/conditions.js';
import { snapshotMatchers } from '../snapshots/manager.js';
import { resolvedResults } from '../vi/api.js';

interface MockState {
  mock: { invocationCallOrder: number[]; calls: unknown[][] };
}

/**
 * Validates a mock and returns the first global invocation sequence number.
 * @param spy Whether generated mocks should preserve original implementations.
 * @returns The number | undefined produced by spyOrder.
 */
function spyOrder(spy: unknown): number | undefined {
  if ((typeof spy !== 'function' && typeof spy !== 'object') || !spy || !('mock' in spy)) {
    throw new TypeError('Expected a spy or mock function');
  }

  const state = spy as MockState;

  if (!Array.isArray(state.mock?.invocationCallOrder)) {
    throw new TypeError('Expected a spy or mock function');
  }

  return state.mock.invocationCallOrder[0];
}

/**
 * Creates the result object used by custom matchers.
 * @param pass Whether the matcher considers the assertion successful.
 * @param explanation Failure explanation shown by the matcher.
 * @returns The value returned by this function ({ pass: boolean; message: () => string; }).
 */
function matcherResult(pass: boolean, explanation: string) {
  return { pass, message: () => `Expected value ${pass ? 'not ' : ''}${explanation}` };
}

export const customMatchers = {
  ...snapshotMatchers,
  /**
   * Matches null or undefined.
   * @param value Value being processed.
   * @returns The value returned by this function ({ pass: boolean; message: () => string; }).
   */
  toBeNullable(value: unknown) {
    return matcherResult(value == null, 'to be null or undefined');
  },
  /**
   * Matches the JavaScript typeof result.
   * @param value Value being processed.
   * @param type Hook phase or value category being processed.
   * @returns The value returned by this function ({ pass: boolean; message: () => string; }).
   */
  toBeTypeOf(value: unknown, type: string) {
    return matcherResult(typeof value === type, `to have type ${type}; got ${typeof value}`);
  },
  /**
   * Matches one value in a list of alternatives using Object.is.
   * @param value Value being processed.
   * @param alternatives Other values allowed by this matcher.
   * @returns The value returned by this function ({ pass: boolean; message: () => string; }).
   */
  toBeOneOf(value: unknown, alternatives: readonly unknown[]) {
    return matcherResult(
      alternatives.some((item) => Object.is(value, item)),
      'to equal one of the alternatives',
    );
  },
  /**
   * Matches when the supplied predicate returns a truthy value.
   * @param value Value being processed.
   * @param predicate Condition that a candidate value must satisfy.
   * @returns The value returned by this function ({ pass: boolean; message: () => string; }).
   */
  toSatisfy<T>(value: T, predicate: (value: T) => unknown) {
    return matcherResult(Boolean(predicate(value)), 'to satisfy the predicate');
  },
  /**
   * Matches when all configured vi.when behaviors have been consumed.
   * @param value Value being processed.
   * @returns The value returned by this function ({ pass: boolean; message: () => string; }).
   */
  toHaveBeenExhausted(value: unknown) {
    return matcherResult(mockExhausted(value), 'to have consumed all registered mock behaviors');
  },
  /**
   * Matches when a mock has at least one fulfilled call.
   * @param value Value being processed.
   * @returns The value returned by this function ({ pass: boolean; message: () => string; }).
   */
  toHaveResolved(value: unknown) {
    return matcherResult(
      resolvedResults(value).some((result) => result.resolved),
      'to have resolved',
    );
  },
  /**
   * Matches the number of fulfilled calls recorded by a mock.
   * @param value Value being processed.
   * @param count Expected number of calls or results.
   * @returns The value returned by this function ({ pass: boolean; message: () => string; }).
   */
  toHaveResolvedTimes(value: unknown, count: number) {
    return matcherResult(
      resolvedResults(value).filter((result) => result.resolved).length === count,
      `to have resolved ${count} times`,
    );
  },
  /**
   * Matches when any call fulfilled with the expected value.
   * @param this Receiver value used as the function context.
   * @param value Value being processed.
   * @param expected Expected value used for comparison.
   * @returns The value returned by this function ({ pass: boolean; message: () => string; }).
   */
  toHaveResolvedWith(this: { equals(a: unknown, b: unknown): boolean }, value: unknown, expected: unknown) {
    return matcherResult(
      resolvedResults(value).some((result) => result.resolved && this.equals(result.value, expected)),
      'to have resolved with the given value',
    );
  },
  /**
   * Matches when the last call fulfilled with the expected value.
   * @param this Receiver value used as the function context.
   * @param value Value being processed.
   * @param expected Expected value used for comparison.
   * @returns The value returned by this function ({ pass: boolean; message: () => string; }).
   */
  toHaveLastResolvedWith(this: { equals(a: unknown, b: unknown): boolean }, value: unknown, expected: unknown) {
    const result = resolvedResults(value).at(-1);

    return matcherResult(
      !!result?.resolved && this.equals(result.value, expected),
      'to have resolved with the given value on the last call',
    );
  },
  /**
   * Matches when the selected one based call fulfilled with the expected value.
   * @param this Receiver value used as the function context.
   * @param value Value being processed.
   * @param n One-based count or index used by this operation.
   * @param expected Expected value used for comparison.
   * @returns The value returned by this function ({ pass: boolean; message: () => string; }).
   */
  toHaveNthResolvedWith(
    this: { equals(a: unknown, b: unknown): boolean },
    value: unknown,
    n: number,
    expected: unknown,
  ) {
    if (!Number.isSafeInteger(n) || n < 1) {
      throw new RangeError('Call index must be a positive integer');
    }

    const result = resolvedResults(value)[n - 1];

    return matcherResult(
      !!result?.resolved && this.equals(result.value, expected),
      `to have resolved with the given value on call ${n}`,
    );
  },
  /**
   * Matches invocation order between two mock functions.
   * @param value Value being processed.
   * @param other Other value used in comparison.
   * @param failIfNoFirstInvocation Whether a spy without an invocation should fail.
   * @returns The value returned by this function ({ pass: boolean; message: () => string; }).
   */
  toHaveBeenCalledBefore(value: unknown, other: unknown, failIfNoFirstInvocation = true) {
    const first = spyOrder(value);
    const second = spyOrder(other);

    return matcherResult(
      first === undefined ? !failIfNoFirstInvocation : second === undefined || first < second,
      'to have been called before the other mock',
    );
  },
  /**
   * Matches invocation order after another mock function.
   * @param value Value being processed.
   * @param other Other value used in comparison.
   * @param failIfNoFirstInvocation Whether a spy without an invocation should fail.
   * @returns The value returned by this function ({ pass: boolean; message: () => string; }).
   */
  toHaveBeenCalledAfter(value: unknown, other: unknown, failIfNoFirstInvocation = true) {
    const first = spyOrder(value);
    const second = spyOrder(other);

    return matcherResult(
      first === undefined ? !failIfNoFirstInvocation : second !== undefined && first > second,
      'to have been called after the other mock',
    );
  },
  /**
   * Matches exactly one call with the given arguments.
   * @param this Receiver value used as the function context.
   * @param value Value being processed.
   * @param args Arguments supplied to the function or mock call.
   * @returns The value returned by this function ({ pass: boolean; message: () => string; }).
   */
  toHaveBeenCalledExactlyOnceWith(
    this: { equals(a: unknown, b: unknown): boolean },
    value: unknown,
    ...args: unknown[]
  ) {
    spyOrder(value);
    const { calls } = (value as MockState).mock;

    return matcherResult(
      calls.length === 1 && this.equals(calls[0], args),
      'to have been called exactly once with the given arguments',
    );
  },
  /**
   * Matches exactly one recorded call.
   * @param value Value being processed.
   * @returns The value returned by this function ({ pass: boolean; message: () => string; }).
   */
  toHaveBeenCalledOnce(value: unknown) {
    spyOrder(value);

    return matcherResult((value as MockState).mock.calls.length === 1, 'to have been called exactly once');
  },
};

assertionApi.extend(customMatchers);

/** Maps Chai spy assertion spellings to the compatible Jest matchers. */
export const chaiSpies = {
  callCount: 'toHaveBeenCalledTimes',
  calledWith: 'toHaveBeenCalledWith',
  calledOnceWith: 'toHaveBeenCalledExactlyOnceWith',
  lastCalledWith: 'toHaveBeenLastCalledWith',
  nthCalledWith: 'toHaveBeenNthCalledWith',
  returned: 'toHaveReturnedWith',
  returnedWith: 'toHaveReturnedWith',
  returnedTimes: 'toHaveReturnedTimes',
  lastReturnedWith: 'toHaveLastReturnedWith',
  nthReturnedWith: 'toHaveNthReturnedWith',
  calledBefore: 'toHaveBeenCalledBefore',
  calledAfter: 'toHaveBeenCalledAfter',
} as const;

/**
 * Invokes a compatible matcher using Chai's current assertion flags.
 * @param context Assertion, VM, or runtime context used by the operation.
 * @param name Name used to identify the test, option, or operation.
 * @param args Arguments supplied to the function or mock call.
 * @returns Nothing.
 */
function invokeChaiSpy(context: object, name: string, args: unknown[]): void {
  invokeMatcher(name, util.flag(context, 'object'), args, !!util.flag(context, 'negate'));
}

for (const [name, matcher] of Object.entries(chaiSpies)) {
  /**
   * function.
   * @param args Arguments supplied to the function or mock call.
   * @returns The value produced by this function.
   */
  Assertion.addMethod(name, function (...args: unknown[]) {
    invokeChaiSpy(this, matcher, args);
  });
}

for (const [name, count] of [
  ['called', null],
  ['calledOnce', 1],
  ['calledTwice', 2],
  ['calledThrice', 3],
] as const) {
  Assertion.addProperty(name, function () {
    invokeChaiSpy(this, count === null ? 'toHaveBeenCalled' : 'toHaveBeenCalledTimes', count === null ? [] : [count]);
  });
}

type Matchers = typeof customMatchers & typeof coreMatchers;
export type BoundMatchers = {
  [K in keyof Matchers]: Matchers[K] extends (actual: never, ...args: infer A) => unknown
    ? (...args: A) => void
    : never;
};

export type { MatcherContext } from './runtime.js';
