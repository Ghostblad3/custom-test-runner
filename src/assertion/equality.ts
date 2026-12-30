import { isDeepStrictEqual } from 'node:util';

const { Map, Set } = globalThis;

export interface Asymmetric {
  asymmetricMatch(value: unknown): boolean;
}

/**
 * Checks whether a value implements the asymmetric matcher protocol.
 * @param value The value to inspect.
 * @returns Whether the value can compare itself with another value.
 */
function isAsymmetricMatcher(value: unknown): value is Asymmetric {
  return (
    !!value && typeof value === 'object' && 'asymmetricMatch' in value && typeof value.asymmetricMatch === 'function'
  );
}

export type Tester = (
  this: { equals: typeof equals },
  a: unknown,
  b: unknown,
  testers: Tester[],
) => boolean | undefined;
export const equalityTesters: Tester[] = [];

/**
 * Compares two values recursively, using the supplied testers before built in rules.
 * @param actual The value being compared.
 * @param expected The value to compare against.
 * @param testers Custom equality testers, tried in order.
 * @param strict Whether prototypes and own properties must match strictly.
 * @param partial Whether only expected properties need to exist on actual.
 * @param seen Object pairs already visited during this recursive comparison.
 * @returns Whether the values match under the selected comparison rules.
 */
export function equals(actual: unknown, expected: unknown, testers = equalityTesters, strict = false): boolean {
  return compare(actual, expected, testers, strict, false);
}

/**
 * Checks whether every enumerable own property in expected matches actual.
 * @param actual Value being checked.
 * @param expected Object containing the required matching properties.
 * @returns Whether `actual` contains matching values for all enumerable own properties in `expected`.
 */
export function subset(actual: unknown, expected: object): boolean {
  return compare(actual, expected, equalityTesters, false, true);
}

/**
 * Returns enumerable own string and symbol keys from an object.
 * @param object Object whose property is inspected or replaced.
 * @returns The PropertyKey[] produced by enumerableOwnKeys.
 */
function enumerableOwnKeys(object: object): PropertyKey[] {
  return Reflect.ownKeys(object).filter((key) => Object.prototype.propertyIsEnumerable.call(object, key));
}

/**
 * Compares values while tracking cycles and applying strict or partial rules.
 * @param actual Received value being checked.
 * @param expected Expected value used for comparison.
 * @param testers Custom equality testers used during comparison.
 * @param strict Whether to use strict equality rules.
 * @param partial Partial configuration to merge with the existing configuration.
 * @param seen Weak map used to preserve object cycles while copying.
 * @returns The boolean produced by compare.
 */
function compare(
  actual: unknown,
  expected: unknown,
  testers: Tester[],
  strict: boolean,
  partial: boolean,
  seen?: Map<object, object>,
): boolean {
  if (isAsymmetricMatcher(expected)) {
    return expected.asymmetricMatch(actual);
  }
  if (isAsymmetricMatcher(actual)) {
    return actual.asymmetricMatch(expected);
  }

  for (let i = 0, n = testers.length; i < n; i++) {
    const testerResult = testers[i].call({ equals }, actual, expected, testers);

    if (testerResult !== undefined) {
      return testerResult;
    }
  }

  if (Object.is(actual, expected)) {
    return true;
  }
  if (!actual || !expected || typeof actual !== 'object' || typeof expected !== 'object') {
    return false;
  }
  if (seen?.has(actual)) {
    return seen.get(actual) === expected;
  }
  if (strict && Object.getPrototypeOf(actual) !== Object.getPrototypeOf(expected)) {
    return false;
  }

  const expectedTag = Object.prototype.toString.call(expected);

  if ((!partial || expectedTag !== '[object Object]') && Object.prototype.toString.call(actual) !== expectedTag) {
    return false;
  }
  if (actual instanceof Error && expected instanceof Error && !partial) {
    return actual.message === expected.message;
  }
  if (Array.isArray(actual) && Array.isArray(expected) && (strict || partial) && actual.length !== expected.length) {
    return false;
  }

  seen ??= new Map();
  seen.set(actual, expected);

  try {
    if ((actual instanceof Map && expected instanceof Map) || (actual instanceof Set && expected instanceof Set)) {
      if (actual.size !== expected.size) {
        return false;
      }

      const unmatchedExpectedItems = [...expected];

      for (const actualItem of actual) {
        const matchingIndex = unmatchedExpectedItems.findIndex((expectedItem) =>
          compare(actualItem, expectedItem, testers, strict, partial, seen),
        );

        if (matchingIndex < 0) {
          return false;
        }

        unmatchedExpectedItems.splice(matchingIndex, 1);
      }

      return true;
    }

    if (
      expectedTag !== '[object Object]' &&
      expectedTag !== '[object Array]' &&
      !(partial && expected instanceof Error)
    ) {
      return isDeepStrictEqual(actual, expected);
    }

    const expectedKeys = enumerableOwnKeys(expected);

    for (let i = 0, n = expectedKeys.length; i < n; i++) {
      const key = expectedKeys[i];

      if (partial ? !Reflect.has(actual, key) : strict && !Object.hasOwn(actual, key)) {
        return false;
      }
      if (!compare(Reflect.get(actual, key), Reflect.get(expected, key), testers, strict, partial, seen)) {
        return false;
      }
    }

    if (!partial) {
      const actualKeys = enumerableOwnKeys(actual);

      for (let i = 0, n = actualKeys.length; i < n; i++) {
        const key = actualKeys[i];

        if (!Object.hasOwn(expected, key) && (strict || Reflect.get(actual, key) !== undefined)) {
          return false;
        }
      }
    }

    return true;
  } finally {
    seen.delete(actual);
  }
}
