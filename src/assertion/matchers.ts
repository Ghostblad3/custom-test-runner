import { Assertion, util } from 'chai'
import { expect as jestExpect } from 'expect'
import { mockExhausted } from '../conditions.js'
import { snapshotMatchers } from '../snapshots.js'
import { resolvedResults } from '../vi.js'

interface MockState {
  mock: { invocationCallOrder: number[]; calls: unknown[][] }
}

/** Validates a mock and returns the first global invocation sequence number. */
function spyOrder(spy: unknown): number | undefined {
  if ((typeof spy !== 'function' && typeof spy !== 'object') || !spy || !('mock' in spy)) {
    throw new TypeError('Expected a spy or mock function')
  }

  const state = spy as MockState

  if (!Array.isArray(state.mock?.invocationCallOrder))
    throw new TypeError('Expected a spy or mock function')

  return state.mock.invocationCallOrder[0]
}

/** Creates the common matcher result consumed by Jest's expect runtime. */
function match(pass: boolean, explanation: string) {
  return { pass, message: () => `Expected value ${pass ? 'not ' : ''}${explanation}` }
}

/** Adds project and snapshot matchers to Jest's shared expect instance. */
export const customMatchers = {
  ...snapshotMatchers,
  toBeNullable(value: unknown) {
    return match(value == null, 'to be null or undefined')
  },
  toBeTypeOf(value: unknown, type: string) {
    return match(typeof value === type, `to have type ${type}; got ${typeof value}`)
  },
  toBeOneOf(value: unknown, alternatives: readonly unknown[]) {
    return match(
      alternatives.some((item) => Object.is(value, item)),
      'to equal one of the alternatives',
    )
  },
  toSatisfy<T>(value: T, predicate: (value: T) => unknown) {
    return match(Boolean(predicate(value)), 'to satisfy the predicate')
  },
  toHaveBeenExhausted(value: unknown) {
    return match(mockExhausted(value), 'to have consumed all registered mock behaviors')
  },
  toHaveResolved(value: unknown) {
    return match(
      resolvedResults(value).some((result) => result.resolved),
      'to have resolved',
    )
  },
  toHaveResolvedTimes(value: unknown, count: number) {
    return match(
      resolvedResults(value).filter((result) => result.resolved).length === count,
      `to have resolved ${count} times`,
    )
  },
  toHaveResolvedWith(
    this: { equals(a: unknown, b: unknown): boolean },
    value: unknown,
    expected: unknown,
  ) {
    return match(
      resolvedResults(value).some(
        (result) => result.resolved && this.equals(result.value, expected),
      ),
      'to have resolved with the given value',
    )
  },
  toHaveLastResolvedWith(
    this: { equals(a: unknown, b: unknown): boolean },
    value: unknown,
    expected: unknown,
  ) {
    const result = resolvedResults(value).at(-1)

    return match(
      !!result?.resolved && this.equals(result.value, expected),
      'to have resolved with the given value on the last call',
    )
  },
  toHaveNthResolvedWith(
    this: { equals(a: unknown, b: unknown): boolean },
    value: unknown,
    n: number,
    expected: unknown,
  ) {
    if (!Number.isSafeInteger(n) || n < 1)
      throw new RangeError('Call index must be a positive integer')

    const result = resolvedResults(value)[n - 1]

    return match(
      !!result?.resolved && this.equals(result.value, expected),
      `to have resolved with the given value on call ${n}`,
    )
  },
  toHaveBeenCalledBefore(value: unknown, other: unknown, failIfNoFirstInvocation = true) {
    const first = spyOrder(value)
    const second = spyOrder(other)

    return match(
      first === undefined ? !failIfNoFirstInvocation : second === undefined || first < second,
      'to have been called before the other mock',
    )
  },
  toHaveBeenCalledAfter(value: unknown, other: unknown, failIfNoFirstInvocation = true) {
    const first = spyOrder(value)
    const second = spyOrder(other)

    return match(
      first === undefined ? !failIfNoFirstInvocation : second !== undefined && first > second,
      'to have been called after the other mock',
    )
  },
  toHaveBeenCalledExactlyOnceWith(
    this: { equals(a: unknown, b: unknown): boolean },
    value: unknown,
    ...args: unknown[]
  ) {
    spyOrder(value)
    const { calls } = (value as MockState).mock

    return match(
      calls.length === 1 && this.equals(calls[0], args),
      'to have been called exactly once with the given arguments',
    )
  },
  toHaveBeenCalledOnce(value: unknown) {
    spyOrder(value)

    return match((value as MockState).mock.calls.length === 1, 'to have been called exactly once')
  },
}

jestExpect.extend(customMatchers)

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
} as const

/** Invokes a Jest spy matcher with the assertion's current value and negation. */
function invokeChaiSpy(context: object, name: string, args: unknown[]): void {
  const assertion = jestExpect(util.flag(context, 'object'))
  const target = util.flag(context, 'negate') ? assertion.not : assertion
  const method = Reflect.get(target, name)

  if (typeof method !== 'function') throw new TypeError(`Unknown spy assertion: ${name}`)

  Reflect.apply(method, target, args)
}

// Keep Chai's spy chains backed by Jest so both assertion APIs share mock semantics.
for (const [name, matcher] of Object.entries(chaiSpies)) {
  Assertion.addMethod(name, function (...args: unknown[]) {
    invokeChaiSpy(this, matcher, args)
  })
}

for (const [name, count] of [
  ['called', null],
  ['calledOnce', 1],
  ['calledTwice', 2],
  ['calledThrice', 3],
] as const) {
  Assertion.addProperty(name, function () {
    invokeChaiSpy(
      this,
      count === null ? 'toHaveBeenCalled' : 'toHaveBeenCalledTimes',
      count === null ? [] : [count],
    )
  })
}

export type BoundMatchers = {
  [K in keyof typeof customMatchers]: (typeof customMatchers)[K] extends (
    actual: never,
    ...args: infer A
  ) => unknown
    ? (...args: A) => void
    : never
}

export type { MatcherContext } from 'expect'
