import type { Expect, Matchers as JestMatchers } from 'expect'
import { assert, expect as chaiExpect, should } from 'chai'
import { expect as jestExpect } from 'expect'
import { assertions } from './runner.js'
import { addSnapshotSerializer } from './snapshots.js'
import { waitForResult } from './vi.js'
import { chaiSpies, customMatchers, type BoundMatchers } from './assertion/matchers.js'

export interface Matchers<R extends void | Promise<void> = void> extends JestMatchers<R> {}

const matcherAliases = {
  toThrowError: 'toThrow',
  toBeCalled: 'toHaveBeenCalled',
  toBeCalledTimes: 'toHaveBeenCalledTimes',
  toBeCalledWith: 'toHaveBeenCalledWith',
} as const

type Methods<R extends void | Promise<void>> = Matchers<R> &
  { [K in keyof typeof matcherAliases]: JestMatchers<R>[(typeof matcherAliases)[K]] } &
  { [K in keyof BoundMatchers]: (...args: Parameters<BoundMatchers[K]>) => R }
type ChaiSpies = { [K in keyof typeof chaiSpies]: (...args: unknown[]) => ChaiChain }
type ChaiSpyProperties = {
  [K in 'called' | 'calledOnce' | 'calledTwice' | 'calledThrice']: ChaiChain
}
type ChaiChain = Chai.Assertion &
  ChaiSpies &
  ChaiSpyProperties & {
    [K in 'to' | 'be' | 'been' | 'have' | 'that' | 'and' | 'with' | 'is' | 'which']: ChaiChain
  }
type Hybrid<R extends void | Promise<void>> = Methods<R> &
  ChaiChain & { not: Methods<R> & ChaiChain }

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

function assertProxy(jest: object, chai: () => object, soft: boolean, message?: string): object {
  function failed(error: unknown) {
    const detail = customMessage(error, message)
    const context = assertions.getStore()

    if (!soft) throw detail
    if (!context)
      throw new Error('expect.soft must be used inside a running test', { cause: detail })

    context.softErrors.push(detail)
  }

  return new Proxy(jest, {
    get(target, prop) {
      if (prop === 'then') return undefined

      prop = matcherKey(prop)

      if (prop === 'not' && prop in target)
        return assertProxy(
          Object(Reflect.get(target, prop)),
          () => {
            const inverse = Reflect.get(chai(), prop)

            return inverse && typeof inverse === 'object' ? inverse : nullChai
          },
          soft,
          message,
        )
      if ((prop === 'resolves' || prop === 'rejects') && prop in target) {
        return assertProxy(Object(Reflect.get(target, prop)), () => nullChai, soft, message)
      }

      const owner = prop in target ? target : chai()

      try {
        const method = Reflect.get(owner, prop)

        if (typeof method === 'function') {
          if (!soft && message === undefined) {
            return owner === target
              ? method
              : new Proxy(method, { apply: (fn, _, args) => Reflect.apply(fn, owner, args) })
          }

          return (...args: unknown[]) => {
            try {
              const result = Reflect.apply(method, owner, args)

              if (result instanceof Promise) {
                const pending = result.catch(failed)

                if (soft) assertions.getStore()?.pending.push(pending)

                return pending
              }

              return result
            } catch (error) {
              return failed(error)
            }
          }
        }
        if (owner !== target && method && typeof method === 'object') {
          return assertProxy({}, () => method, soft, message)
        }

        return method
      } catch (error) {
        return failed(error)
      }
    },
  })
}

const nullChai = Object.create(null) as object

function wrap(value: unknown, soft: boolean, message?: string) {
  let chai: object | undefined

  return assertProxy(jestExpect(value), () => (chai ??= chaiExpect(value)), soft, message)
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
            waitForResult(async () => {
              const assertion = jestExpect(await callback())
              const owner = negate ? assertion.not : assertion
              const matcher = Reflect.get(owner, key)

              if (
                typeof matcher !== 'function' ||
                key === 'toThrow' ||
                String(key).includes('Snapshot')
              ) {
                throw new TypeError(`Unsupported poll matcher: ${String(key)}`)
              }

              await Reflect.apply(matcher, owner, args)
            }, {
              ...options,
              message: options.message ?? `Assertion did not pass within ${options.timeout ?? 1000} ms`,
            }, false)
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

        if (result instanceof Promise)
          throw new Error('schemaMatching requires a synchronous validator')

        return !!result && typeof result === 'object' && !('issues' in result && result.issues)
      },
      toAsymmetricMatcher: () => 'SchemaMatching',
      toString: () => 'SchemaMatching',
    }
  },
}

const runtime = Object.assign(
  (value: unknown, message?: string) => wrap(value, false, message) as RuntimeAssertion,
  jestExpect,
  staticMethods,
)

export const expect = runtime as Omit<Expect, keyof RuntimeExpect> & RuntimeExpect
export { assert, should }
