import { inspect } from 'node:util';
import { Assertion, util } from 'chai';
import { closeTo, coreMatchers } from './core.js';
import { equals, equalityTesters, subset, type Tester } from './equality.js';

const state = {
  assertionCalls: 0,
  numPassingAsserts: 0,
  expectedAssertionsNumber: null as number | null,
  isExpectingAssertions: false,
  suppressedErrors: [] as Error[],
  currentTestName: '',
};

const utils = {
  printExpected: inspect,
  printReceived: inspect,
  stringify: inspect,
  /**
   * matcher hint.
   * @param name Name used to identify the test, option, or operation.
   * @param received Value received by the matcher.
   * @param expected Expected value used for comparison.
   * @returns Returns a value of type string.
   */
  matcherHint: (name: string, received = 'received', expected = 'expected') =>
    `expect(${received})${name}(${expected})`,
  /**
   * diff.
   * @param expected Expected value used for comparison.
   * @param actual Received value being checked.
   * @returns Returns a value of type string.
   */
  diff: (expected: unknown, actual: unknown) => `Expected: ${inspect(expected)}\nReceived: ${inspect(actual)}`,
  EXPECTED_COLOR: String,
  RECEIVED_COLOR: String,
  BOLD_WEIGHT: String,
  DIM_COLOR: String,
};

export interface MatcherContext extends Readonly<typeof state> {
  equals: typeof equals;
  customTesters: Tester[];
  isNot: boolean;
  promise: string;
  utils: typeof utils;
}

interface MatchResult {
  pass: boolean;
  message(): string;
}

type Matcher = (this: MatcherContext, ...args: never[]) => MatchResult | Promise<MatchResult>;
const registry = new Map<string, Matcher>();

/**
 * Checks whether a matcher is registered for direct assertion dispatch.
 * @param name Matcher name after alias resolution.
 * @returns Whether a matcher with that name is installed.
 */
export function hasMatcher(name: string): boolean {
  return registry.has(name);
}

/**
 * Creates the context passed to a matcher invocation.
 * @param isNot Whether matcher results should be negated.
 * @param promise Promise assertion mode to apply.
 * @returns The MatcherContext produced by createMatcherContext.
 */
function createMatcherContext(isNot: boolean, promise: string): MatcherContext {
  return { ...state, equals, customTesters: equalityTesters, isNot, promise, utils };
}

/**
 * Resolves and invokes a matcher, then records whether the assertion passed.
 * @param name Name used to identify the test, option, or operation.
 * @param value Value being processed.
 * @param args Arguments supplied to the function or mock call.
 * @param negate Whether to invert the matcher result.
 * @param promise Promise assertion mode to apply.
 * @returns The value returned by this function (void | Promise<void>).
 */
export function invokeMatcher(name: string, value: unknown, args: unknown[], negate: boolean, promise = '') {
  const matcher = registry.get(name);

  if (!matcher) {
    throw new TypeError(`Unknown matcher: ${name}`);
  }

  const matcherResult = Reflect.apply(matcher, createMatcherContext(negate, promise), [value, ...args]);

  /**
   * Validates a matcher result and updates assertion counters.
   * @param outcome Matcher outcome returned by the matcher implementation.
   * @returns The value returned by this function (void).
   */
  function checkMatcherResult(outcome: MatchResult) {
    if (typeof outcome?.pass !== 'boolean') {
      throw new TypeError(`Invalid matcher result from ${name}`);
    }

    state.assertionCalls++;

    if (outcome.pass === negate) {
      throw new Error(outcome.message());
    }

    state.numPassingAsserts++;
  }

  return matcherResult instanceof Promise ? matcherResult.then(checkMatcherResult) : checkMatcherResult(matcherResult);
}

/**
 * Creates positive or negated asymmetric matcher factories.
 * @param negate Whether to invert the matcher result.
 * @returns The value returned by this function ({ anything: () => { $$typeof: symbol; asymmetricMatch: (value: unknown) => boolean; toString: () => string; toAsymmetricMatcher: () => string; }; any: (type: Function) => { $$typeof: symbol; asymmetricMatch: (value: unknown) => boolean; toString: () => string; toAsymmetricMatcher: () => string; }; objectContaining: (expected: object) => { $$typeof: symbol; asymmetricMatch: (value: unknown) => boolean; toString: () => string; toAsymmetricMatcher: () => string; }; arrayContaining: (expected: unknown[]) => { $$typeof: symbol; asymmetricMatch: (value: unknown) => boolean; toString: () => string; toAsymmetricMatcher: () => string; }; arrayOf: (expected: unknown) => { $$typeof: symbol; asymmetricMatch: (value: unknown) => boolean; toString: () => string; toAsymmetricMatcher: () => string; }; stringContaining: (expected: string) => { $$typeof: symbol; asymmetricMatch: (value: unknown) => boolean; toString: () => string; toAsymmetricMatcher: () => string; }; stringMatching: (expected: string | RegExp) => { $$typeof: symbol; asymmetricMatch: (value: unknown) => boolean; toString: () => string; toAsymmetricMatcher: () => string; }; closeTo: (expected: number, precision?: number) => { $$typeof: symbol; asymmetricMatch: (value: unknown) => boolean; toString: () => string; toAsymmetricMatcher: () => string; }; }).
 */
function createAsymmetricMatchers(negate: boolean) {
  /**
   * Wraps a predicate in Jest's asymmetric matcher protocol.
   * @param name Name used to identify the test, option, or operation.
   * @param matchesValue Predicate that tests whether a value matches.
   * @returns The value returned by this function ({ $$typeof: symbol; asymmetricMatch: (value: unknown) => boolean; toString: () => string; toAsymmetricMatcher: () => string; }).
   */
  function createAsymmetricMatcher(name: string, matchesValue: (value: unknown) => boolean) {
    return {
      $$typeof: Symbol.for('jest.asymmetricMatcher'),
      /**
       * asymmetric match.
       * @param value Value being processed.
       * @returns Returns a value of type boolean.
       */
      asymmetricMatch: (value: unknown) => matchesValue(value) !== negate,
      toString: () => name,
      toAsymmetricMatcher: () => name,
    };
  }

  return {
    anything: () => createAsymmetricMatcher('Anything', (value) => value != null),
    /**
     * any.
     * @param type Hook phase or value category being processed.
     * @returns Returns a value of type { $$typeof: symbol; asymmetricMatch: (value: unknown) => boolean; toString: () => string; toAsymmetricMatcher: () => string; }.
     */
    any: (type: Function) =>
      createAsymmetricMatcher(
        `Any<${type.name}>`,
        (value) =>
          value instanceof type ||
          (type === Object ? typeof value === 'object' : value != null && Object(value).constructor === type),
      ),
    /**
     * object containing.
     * @param expected Expected value used for comparison.
     * @returns Returns a value of type { $$typeof: symbol; asymmetricMatch: (value: unknown) => boolean; toString: () => string; toAsymmetricMatcher: () => string; }.
     */
    objectContaining: (expected: object) =>
      createAsymmetricMatcher('ObjectContaining', (value) => subset(value, expected)),
    /**
     * array containing.
     * @param expected Expected value used for comparison.
     * @returns Returns a value of type { $$typeof: symbol; asymmetricMatch: (value: unknown) => boolean; toString: () => string; toAsymmetricMatcher: () => string; }.
     */
    arrayContaining: (expected: unknown[]) =>
      createAsymmetricMatcher(
        'ArrayContaining',
        (value) => Array.isArray(value) && expected.every((item) => value.some((entry) => equals(entry, item))),
      ),
    /**
     * array of.
     * @param expected Expected value used for comparison.
     * @returns Returns a value of type { $$typeof: symbol; asymmetricMatch: (value: unknown) => boolean; toString: () => string; toAsymmetricMatcher: () => string; }.
     */
    arrayOf: (expected: unknown) =>
      createAsymmetricMatcher(
        'ArrayOf',
        (value) => Array.isArray(value) && value.every((entry) => equals(entry, expected)),
      ),
    /**
     * string containing.
     * @param expected Expected value used for comparison.
     * @returns Returns a value of type { $$typeof: symbol; asymmetricMatch: (value: unknown) => boolean; toString: () => string; toAsymmetricMatcher: () => string; }.
     */
    stringContaining: (expected: string) =>
      createAsymmetricMatcher('StringContaining', (value) => typeof value === 'string' && value.includes(expected)),
    /**
     * string matching.
     * @param expected Expected value used for comparison.
     * @returns Returns a value of type { $$typeof: symbol; asymmetricMatch: (value: unknown) => boolean; toString: () => string; toAsymmetricMatcher: () => string; }.
     */
    stringMatching: (expected: string | RegExp) =>
      createAsymmetricMatcher(
        'StringMatching',
        (value) => typeof value === 'string' && new RegExp(expected).test(value),
      ),
    /**
     * close to.
     * @param expected Expected value used for comparison.
     * @param precision Number of decimal places used for comparison.
     * @returns Returns a value of type { $$typeof: symbol; asymmetricMatch: (value: unknown) => boolean; toString: () => string; toAsymmetricMatcher: () => string; }.
     */
    closeTo: (expected: number, precision?: number) =>
      createAsymmetricMatcher('CloseTo', (value) => typeof value === 'number' && closeTo(value, expected, precision)),
  };
}

/**
 * Registers matchers for both the assertion API and Chai's assertion chain.
 * @param matchers Matcher functions to install.
 * @returns The value returned by this function (void).
 */
function installMatchers(matchers: Record<string, Matcher>) {
  for (const [name, matcher] of Object.entries(matchers)) {
    registry.set(name, matcher);
    /**
     * function.
     * @param args Arguments supplied to the function or mock call.
     * @returns The value produced by this function.
     */
    Assertion.addMethod(name, function (...args: unknown[]) {
      return invokeMatcher(name, util.flag(this, 'object'), args, !!util.flag(this, 'negate'));
    });
  }
}

installMatchers(coreMatchers);

export const assertionApi = {
  ...createAsymmetricMatchers(false),
  not: createAsymmetricMatchers(true),
  getState: () => state,
  /**
   * Applies a partial update to assertion counters and flags.
   * @param update Whether existing snapshots or state should be updated.
   * @returns The value returned by this function (void).
   */
  setState(update: Partial<typeof state>) {
    Object.assign(state, update);
  },
  /**
   * Sets the exact number of assertions expected for the current test.
   * @param count Expected number of calls or results.
   * @returns The value returned by this function (void).
   */
  assertions(count: number) {
    state.expectedAssertionsNumber = count;
  },
  /**
   * Requires at least one assertion in the current test.
   * @returns Nothing.
   */
  hasAssertions() {
    state.isExpectingAssertions = true;
  },
  /**
   * Adds custom testers to the shared deep equality tester list.
   * @param testers Custom equality testers used during comparison.
   * @returns The value returned by this function (void).
   */
  addEqualityTesters(testers: Tester[]) {
    equalityTesters.push(...testers);
  },
  /**
   * Registers matcher methods and their asymmetric matcher forms.
   * @param this Receiver value used as the function context.
   * @param matchers Matcher functions to install.
   * @returns The value returned by this function (void).
   */
  extend(this: object, matchers: Record<string, Matcher>) {
    installMatchers(matchers);

    for (const [name, matcher] of Object.entries(matchers)) {
      for (const inverse of [false, true]) {
        const target = inverse ? assertionApi.not : this;

        Reflect.set(target, name, (...args: unknown[]) => ({
          $$typeof: Symbol.for('jest.asymmetricMatcher'),
          toString: () => name,
          toAsymmetricMatcher: () => name,
          /**
           * Tests the received value against this asymmetric matcher.
           * @param value Value being processed.
           * @returns The value returned by this function (boolean).
           */
          asymmetricMatch(value: unknown) {
            const matcherResult = Reflect.apply(matcher, createMatcherContext(inverse, ''), [value, ...args]);

            if (matcherResult instanceof Promise) {
              throw new TypeError('Asymmetric matchers must be synchronous');
            }

            return matcherResult.pass !== inverse;
          },
        }));
      }
    }
  },
};

/** Collects suppressed errors and unmet assertion count requirements. */
export function assertionErrors() {
  const { assertionCalls, expectedAssertionsNumber, isExpectingAssertions, suppressedErrors } = state;
  const errors = [...suppressedErrors];

  if (expectedAssertionsNumber !== null && expectedAssertionsNumber !== assertionCalls) {
    errors.push(new Error(`Expected ${expectedAssertionsNumber} assertions, received ${assertionCalls}`));
  }

  if (isExpectingAssertions && !assertionCalls) {
    errors.push(new Error('Expected at least one assertion'));
  }

  return errors;
}
