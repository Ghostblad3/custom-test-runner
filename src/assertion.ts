import { assert, Assertion, expect as chaiExpect, should, util } from 'chai'
import { assertionApi, invokeMatcher } from './assertion/runtime.js'
import { assertions } from './runner.js'
import { addSnapshotSerializer } from './snapshots.js'
import { waitForResult } from './vi.js'
import { chaiSpies, type BoundMatchers } from './assertion/matchers.js'

type Bound<R> = { [K in keyof BoundMatchers]: (...args: Parameters<BoundMatchers[K]>) => R }
export interface Matchers<R extends void | Promise<void> = void> extends Bound<R> {}

const matcherAliases = {
  toThrowError: 'toThrow',
  toBeCalled: 'toHaveBeenCalled',
  toBeCalledTimes: 'toHaveBeenCalledTimes',
  toBeCalledWith: 'toHaveBeenCalledWith',
  toBeLastCalledWith: 'toHaveBeenLastCalledWith',
  toReturn: 'toHaveReturned',
  toReturnTimes: 'toHaveReturnedTimes',
  toReturnWith: 'toHaveReturnedWith',
} as const

type Methods<R extends void | Promise<void>> = Matchers<R> & {
  [K in keyof typeof matcherAliases]: Matchers<R>[(typeof matcherAliases)[K]]
}
type ChaiSpies = { [K in keyof typeof chaiSpies]: (...args: unknown[]) => ChaiChain }
type ChaiSpyProperties = {
  [K in 'called' | 'calledOnce' | 'calledTwice' | 'calledThrice']: ChaiChain
}
type ChaiChain = Chai.Assertion &
  ChaiSpies &
  ChaiSpyProperties & {
    [K in 'to' | 'be' | 'been' | 'have' | 'that' | 'and' | 'with' | 'is' | 'which']: ChaiChain
  }
type Hybrid<R extends void | Promise<void>> = Methods<R> & ChaiChain & { not: Methods<R> & ChaiChain }

interface PollOptions {
  interval?: number
  timeout?: number
  message?: string
}
type PollMatchers = Methods<Promise<void>> & { not: Methods<Promise<void>> }
type RuntimeAssertion = Hybrid<void> & {
  resolves: PollMatchers
  rejects: PollMatchers
}
type RuntimeExpect = {
  <T>(value: T, message?: string): RuntimeAssertion
  soft<T>(value: T, message?: string): RuntimeAssertion
  poll(callback: () => unknown, options?: PollOptions): PollMatchers
  assert: typeof assert
  fail(message?: string): never
  unreachable(message?: string): never
  addSnapshotSerializer: typeof addSnapshotSerializer
  schemaMatching(schema: { '~standard': { validate(value: unknown): unknown } }): unknown
}

function customMessage(error: unknown, message?: string) {
  if (message === undefined || !(error instanceof Error)) return error

  return new Error(message, { cause: error })
}

function matcherKey(key: string | symbol) {
  return isMatcherAlias(key) ? matcherAliases[key] : key
}

function isMatcherAlias(key: PropertyKey): key is keyof typeof matcherAliases {
  return Object.hasOwn(matcherAliases, key)
}

function isAssertion(value: unknown): value is Chai.Assertion {
  return value instanceof Assertion
}

function wrap(value: unknown, soft: boolean, message?: string) {
  function failed(error: unknown) {
    const detail = customMessage(error, message)
    const context = assertions.getStore()

    if (!soft) throw detail
    if (!context) throw new Error('expect.soft must be used inside a running test', { cause: detail })

    context.softErrors.push(detail)
  }

  function run(action: () => unknown) {
    try {
      const result = action()

      if (!(result instanceof Promise)) return result

      const pending = result.catch(failed)

      if (soft) assertions.getStore()?.pending.push(pending)

      return pending
    } catch (error) {
      return failed(error)
    }
  }

  function asyncChain(mode: 'resolves' | 'rejects', negate = false): object {
    return new Proxy(
      {},
      {
        get(_, prop) {
          if (prop === 'then') return undefined
          if (prop === 'not') return asyncChain(mode, !negate)

          return (...args: unknown[]) =>
            run(async () => {
              const input = mode === 'rejects' && typeof value === 'function' ? value() : value

              if (!input || typeof input.then !== 'function') throw new TypeError(`Expected a promise for .${mode}`)

              const outcome = await Promise.resolve(input).then(
                (received) => ({ mode: 'resolves', received }),
                (received) => ({ mode: 'rejects', received }),
              )

              if (outcome.mode !== mode)
                throw new Error(
                  `Expected promise to ${mode.slice(0, -1)} but it ${mode === 'rejects' ? 'resolved' : 'rejected'}`,
                  { cause: outcome.received },
                )

              return invokeMatcher(String(matcherKey(prop)), outcome.received, args, negate, mode)
            })
        },
      },
    )
  }

  function chain(owner: Chai.Assertion): object {
    return new Proxy(owner, {
      get(target, key) {
        if (key === 'then') return undefined
        if (key === 'resolves' || key === 'rejects') return asyncChain(key)
        if (key === 'not') {
          const inverse = chaiExpect(value)

          util.transferFlags(target, inverse)

          return chain(inverse.not)
        }

        const member = run(() => Reflect.get(target, matcherKey(key)))

        if (typeof member === 'function') {
          return new Proxy(member, {
            apply: (method, _, args) => run(() => Reflect.apply(method, target, args)),
          })
        }

        return isAssertion(member) ? chain(member) : member
      },
    })
  }

  return chain(chaiExpect(value))
}

function poll(callback: () => unknown, options: PollOptions = {}) {
  const proxy = (negate: boolean): object =>
    new Proxy(
      {},
      {
        get(_, key) {
          if (key === 'not') return proxy(!negate)
          if (key === 'then') return undefined

          key = matcherKey(key)

          return (...args: unknown[]) =>
            waitForResult(
              async () => {
                if (key === 'toThrow' || String(key).includes('Snapshot')) {
                  throw new TypeError(`Unsupported poll matcher: ${String(key)}`)
                }

                await invokeMatcher(String(key), await callback(), args, negate)
              },
              {
                ...options,
                message: options.message ?? `Assertion did not pass within ${options.timeout ?? 1000} ms`,
              },
              false,
            )
        },
      },
    )

  return proxy(false)
}

function fail(message = 'Assertion failed'): never {
  throw new Error(message)
}

const staticMethods = {
  soft: (value: unknown, message?: string) => wrap(value, true, message) as RuntimeAssertion,
  poll,
  assert,
  fail,
  unreachable: (message = 'Reached unreachable code') => fail(message),
  addSnapshotSerializer,
  schemaMatching(schema: { '~standard': { validate(value: unknown): unknown } }) {
    return {
      $$typeof: Symbol.for('jest.asymmetricMatcher'),
      asymmetricMatch(value: unknown) {
        const result = schema['~standard'].validate(value)

        if (result instanceof Promise) throw new Error('schemaMatching requires a synchronous validator')

        return !!result && typeof result === 'object' && !('issues' in result && result.issues)
      },
      toAsymmetricMatcher: () => 'SchemaMatching',
      toString: () => 'SchemaMatching',
    }
  },
}

const runtime = Object.assign(
  (value: unknown, message?: string) => wrap(value, false, message) as RuntimeAssertion,
  assertionApi,
  staticMethods,
)

export const expect = runtime as typeof assertionApi & RuntimeExpect
export { assert, should }
