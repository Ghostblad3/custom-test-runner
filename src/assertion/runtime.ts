import { inspect } from 'node:util'
import { Assertion, util } from 'chai'
import { closeTo, coreMatchers } from './core.js'
import { equals, equalityTesters, subset, type Tester } from './equality.js'

const state = {
  assertionCalls: 0,
  numPassingAsserts: 0,
  expectedAssertionsNumber: null as number | null,
  isExpectingAssertions: false,
  suppressedErrors: [] as Error[],
  currentTestName: '',
}

const utils = {
  printExpected: inspect,
  printReceived: inspect,
  stringify: inspect,
  matcherHint: (name: string, received = 'received', expected = 'expected') =>
    `expect(${received})${name}(${expected})`,
  diff: (expected: unknown, actual: unknown) => `Expected: ${inspect(expected)}\nReceived: ${inspect(actual)}`,
  EXPECTED_COLOR: String,
  RECEIVED_COLOR: String,
  BOLD_WEIGHT: String,
  DIM_COLOR: String,
}

export interface MatcherContext extends Readonly<typeof state> {
  equals: typeof equals
  customTesters: Tester[]
  isNot: boolean
  promise: string
  utils: typeof utils
}

interface MatchResult {
  pass: boolean
  message(): string
}

type Matcher = (this: MatcherContext, ...args: never[]) => MatchResult | Promise<MatchResult>
const registry = new Map<string, Matcher>()

function context(isNot: boolean, promise: string): MatcherContext {
  return { ...state, equals, customTesters: equalityTesters, isNot, promise, utils }
}

export function invokeMatcher(name: string, value: unknown, args: unknown[], negate: boolean, promise = '') {
  const matcher = registry.get(name)

  if (!matcher) throw new TypeError(`Unknown matcher: ${name}`)

  const result = Reflect.apply(matcher, context(negate, promise), [value, ...args])

  function check(outcome: MatchResult) {
    if (typeof outcome?.pass !== 'boolean') throw new TypeError(`Invalid matcher result from ${name}`)

    state.assertionCalls++

    if (outcome.pass === negate) throw new Error(outcome.message())

    state.numPassingAsserts++
  }

  return result instanceof Promise ? result.then(check) : check(result)
}

function asymmetricMethods(negate: boolean) {
  function asymmetric(name: string, match: (value: unknown) => boolean) {
    return {
      $$typeof: Symbol.for('jest.asymmetricMatcher'),
      asymmetricMatch: (value: unknown) => match(value) !== negate,
      toString: () => name,
      toAsymmetricMatcher: () => name,
    }
  }

  return {
    anything: () => asymmetric('Anything', (value) => value != null),
    any: (type: Function) =>
      asymmetric(
        `Any<${type.name}>`,
        (value) =>
          value instanceof type ||
          (type === Object ? typeof value === 'object' : value != null && Object(value).constructor === type),
      ),
    objectContaining: (expected: object) => asymmetric('ObjectContaining', (value) => subset(value, expected)),
    arrayContaining: (expected: unknown[]) =>
      asymmetric(
        'ArrayContaining',
        (value) => Array.isArray(value) && expected.every((item) => value.some((entry) => equals(entry, item))),
      ),
    arrayOf: (expected: unknown) =>
      asymmetric('ArrayOf', (value) => Array.isArray(value) && value.every((entry) => equals(entry, expected))),
    stringContaining: (expected: string) =>
      asymmetric('StringContaining', (value) => typeof value === 'string' && value.includes(expected)),
    stringMatching: (expected: string | RegExp) =>
      asymmetric('StringMatching', (value) => typeof value === 'string' && new RegExp(expected).test(value)),
    closeTo: (expected: number, precision?: number) =>
      asymmetric('CloseTo', (value) => typeof value === 'number' && closeTo(value, expected, precision)),
  }
}

function install(matchers: Record<string, Matcher>) {
  for (const [name, matcher] of Object.entries(matchers)) {
    registry.set(name, matcher)
    Assertion.addMethod(name, function (...args: unknown[]) {
      return invokeMatcher(name, util.flag(this, 'object'), args, !!util.flag(this, 'negate'))
    })
  }
}

install(coreMatchers)

export const assertionApi = {
  ...asymmetricMethods(false),
  not: asymmetricMethods(true),
  getState: () => state,
  setState(update: Partial<typeof state>) {
    Object.assign(state, update)
  },
  assertions(count: number) {
    state.expectedAssertionsNumber = count
  },
  hasAssertions() {
    state.isExpectingAssertions = true
  },
  addEqualityTesters(testers: Tester[]) {
    equalityTesters.push(...testers)
  },
  extend(this: object, matchers: Record<string, Matcher>) {
    install(matchers)

    for (const [name, matcher] of Object.entries(matchers)) {
      for (const inverse of [false, true]) {
        const target = inverse ? assertionApi.not : this

        Reflect.set(target, name, (...args: unknown[]) => ({
          $$typeof: Symbol.for('jest.asymmetricMatcher'),
          toString: () => name,
          toAsymmetricMatcher: () => name,
          asymmetricMatch(value: unknown) {
            const result = Reflect.apply(matcher, context(inverse, ''), [value, ...args])

            if (result instanceof Promise) throw new TypeError('Asymmetric matchers must be synchronous')

            return result.pass !== inverse
          },
        }))
      }
    }
  },
}

export function assertionErrors() {
  const { assertionCalls, expectedAssertionsNumber, isExpectingAssertions, suppressedErrors } = state
  const errors = [...suppressedErrors]

  if (expectedAssertionsNumber !== null && expectedAssertionsNumber !== assertionCalls) {
    errors.push(new Error(`Expected ${expectedAssertionsNumber} assertions, received ${assertionCalls}`))
  }

  if (isExpectingAssertions && !assertionCalls) errors.push(new Error('Expected at least one assertion'))

  return errors
}
