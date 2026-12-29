import { inspect } from 'node:util'
import { equals, subset } from './equality.js'
import { isMockFunction } from '../vi/spy.js'
import type { MatcherContext } from './runtime.js'

function result(pass: boolean, received: unknown, name: string, expected?: unknown) {
  return {
    pass,
    message: () =>
      `Expected ${inspect(received)} ${pass ? 'not ' : ''}${name}${expected === undefined ? '' : ` ${inspect(expected)}`}`,
  }
}

function matches(text: string, pattern: RegExp | string) {
  return typeof pattern === 'string' ? text.includes(pattern) : new RegExp(pattern).test(text)
}

function mockState(value: unknown) {
  if (!isMockFunction(value)) throw new TypeError('Expected a spy or mock function')

  return value.mock
}

function position(n: number) {
  if (!Number.isSafeInteger(n) || n < 1) throw new RangeError('Call index must be a positive integer')

  return n - 1
}

function calledWith(value: unknown, args: unknown[], index?: number) {
  const { calls } = mockState(value)
  const match = (call?: unknown[]) => call?.length === args.length && equals(call, args)
  const pass = index === undefined ? calls.some(match) : match(calls.at(index))

  return result(pass, calls, 'to have been called with', args)
}

function returnedWith(value: unknown, expected: unknown, index?: number) {
  const { results } = mockState(value)
  const match = (entry?: (typeof results)[number]) => entry?.type === 'return' && equals(entry.value, expected)

  return result(
    index === undefined ? results.some(match) : match(results.at(index)),
    results,
    'to have returned',
    expected,
  )
}

export function closeTo(value: number, expected: number, precision = 2) {
  return value === expected || Math.abs(value - expected) < 0.5 * 10 ** -precision
}

export const coreMatchers = {
  toBe: (a: unknown, b: unknown) => result(Object.is(a, b), a, 'to be', b),
  toEqual: (a: unknown, b: unknown) => result(equals(a, b), a, 'to equal', b),
  toStrictEqual: (a: unknown, b: unknown) => result(equals(a, b, undefined, true), a, 'to strictly equal', b),
  toBeNull: (a: unknown) => result(a === null, a, 'to be null'),
  toBeNaN: (a: unknown) => result(Number.isNaN(a), a, 'to be NaN'),
  toBeTruthy: (a: unknown) => result(!!a, a, 'to be truthy'),
  toBeFalsy: (a: unknown) => result(!a, a, 'to be falsy'),
  toBeDefined: (a: unknown) => result(a !== undefined, a, 'to be defined'),
  toBeUndefined: (a: unknown) => result(a === undefined, a, 'to be undefined'),
  toBeInstanceOf: (a: unknown, b: Function) => result(a instanceof b, a, 'to be an instance of', b),
  toBeCloseTo: (a: number, b: number, precision?: number) => result(closeTo(a, b, precision), a, 'to be close to', b),
  toBeGreaterThan: (a: number | bigint, b: number | bigint) => result(a > b, a, 'to be greater than', b),
  toBeGreaterThanOrEqual: (a: number | bigint, b: number | bigint) => result(a >= b, a, 'to be at least', b),
  toBeLessThan: (a: number | bigint, b: number | bigint) => result(a < b, a, 'to be less than', b),
  toBeLessThanOrEqual: (a: number | bigint, b: number | bigint) => result(a <= b, a, 'to be at most', b),
  toHaveLength: (a: { length: number }, b: number) => result(a.length === b, a, 'to have length', b),
  toMatchObject: (a: unknown, b: object) => result(subset(a, b), a, 'to match', b),
  toMatch(a: string, pattern: string | RegExp) {
    if (typeof a !== 'string') throw new TypeError('Expected a string')

    return result(matches(a, pattern), a, 'to match', pattern)
  },
  toContain(a: Iterable<unknown>, b: unknown) {
    const pass = typeof a === 'string' ? typeof b === 'string' && a.includes(b) : Array.from(a).indexOf(b) !== -1

    return result(pass, a, 'to contain', b)
  },
  toContainEqual(a: Iterable<unknown>, b: unknown) {
    return result(
      Array.from(a).some((item) => equals(item, b)),
      a,
      'to contain an item equal to',
      b,
    )
  },
  toHaveProperty(a: unknown, path: string | readonly (string | number)[], ...expected: [unknown?]) {
    const parts =
      typeof path === 'string'
        ? path
            .replace(/\[(\d+)\]/g, '.$1')
            .replace(/^\./, '')
            .split('.')
        : path
    let value = a

    for (let i = 0, n = parts.length; i < n; i++) {
      if (value == null || !Reflect.has(Object(value), parts[i])) return result(false, a, 'to have property', path)

      value = Reflect.get(Object(value), parts[i])
    }

    return result(!expected.length || equals(value, expected[0]), a, 'to have property', path)
  },
  toThrow(this: MatcherContext, actual: unknown, expected?: unknown) {
    let error = actual

    if (this.promise !== 'rejects') {
      if (typeof actual !== 'function') throw new TypeError('Expected a function')

      try {
        actual()

        return result(false, actual, 'to throw', expected)
      } catch (caught) {
        error = caught
      }
    }

    const message = error instanceof Error ? error.message : String(error)
    const pass =
      expected === undefined ||
      (typeof expected === 'string' || expected instanceof RegExp
        ? matches(message, expected)
        : typeof expected === 'function'
          ? error instanceof expected
          : equals(error, expected))

    return result(pass, error, 'to match thrown error', expected)
  },
  toHaveBeenCalled(value: unknown) {
    return result(mockState(value).calls.length > 0, value, 'to have been called')
  },
  toHaveBeenCalledTimes(value: unknown, count: number) {
    const calls = mockState(value).calls.length

    return result(calls === count, calls, 'to equal call count', count)
  },
  toHaveBeenCalledWith: (value: unknown, ...args: unknown[]) => calledWith(value, args),
  toHaveBeenLastCalledWith: (value: unknown, ...args: unknown[]) => calledWith(value, args, -1),
  toHaveBeenNthCalledWith: (value: unknown, n: number, ...args: unknown[]) => calledWith(value, args, position(n)),
  toHaveReturned(value: unknown) {
    return result(
      mockState(value).results.some((item) => item.type === 'return'),
      value,
      'to have returned',
    )
  },
  toHaveReturnedTimes(value: unknown, count: number) {
    const returns = mockState(value).results.reduce((total, item) => total + (item.type === 'return' ? 1 : 0), 0)

    return result(returns === count, returns, 'to equal return count', count)
  },
  toHaveReturnedWith: (value: unknown, expected: unknown) => returnedWith(value, expected),
  toHaveLastReturnedWith: (value: unknown, expected: unknown) => returnedWith(value, expected, -1),
  toHaveNthReturnedWith: (value: unknown, n: number, expected: unknown) => returnedWith(value, expected, position(n)),
}
