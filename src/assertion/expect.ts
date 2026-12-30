import { assert, Assertion, expect as chaiExpect, should, util } from 'chai';
import { assertionApi, hasMatcher, invokeMatcher } from './runtime.js';
import { assertions } from '../runner/context.js';
import { addSnapshotSerializer } from '../snapshots/manager.js';
import { waitForResult } from '../vi/api.js';
import { chaiSpies, type BoundMatchers } from './matchers.js';

type Bound<R> = { [K in keyof BoundMatchers]: (...args: Parameters<BoundMatchers[K]>) => R };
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
} as const;

type Methods<R extends void | Promise<void>> = Matchers<R> & {
  [K in keyof typeof matcherAliases]: Matchers<R>[(typeof matcherAliases)[K]];
};
type ChaiSpies = { [K in keyof typeof chaiSpies]: (...args: unknown[]) => ChaiChain };
type ChaiSpyProperties = {
  [K in 'called' | 'calledOnce' | 'calledTwice' | 'calledThrice']: ChaiChain;
};
type ChaiChain = Chai.Assertion &
  ChaiSpies &
  ChaiSpyProperties & {
    [K in 'to' | 'be' | 'been' | 'have' | 'that' | 'and' | 'with' | 'is' | 'which']: ChaiChain;
  };
type Hybrid<R extends void | Promise<void>> = Methods<R> & ChaiChain & { not: Methods<R> & ChaiChain };

interface PollOptions {
  interval?: number;
  timeout?: number;
  message?: string;
}
type PollMatchers = Methods<Promise<void>> & { not: Methods<Promise<void>> };
type RuntimeAssertion = Hybrid<void> & {
  resolves: PollMatchers;
  rejects: PollMatchers;
};
type RuntimeExpect = {
  <T>(value: T, message?: string): RuntimeAssertion;
  soft<T>(value: T, message?: string): RuntimeAssertion;
  poll(callback: () => unknown, options?: PollOptions): PollMatchers;
  assert: typeof assert;
  fail(message?: string): never;
  unreachable(message?: string): never;
  addSnapshotSerializer: typeof addSnapshotSerializer;
  schemaMatching(schema: { '~standard': { validate(value: unknown): unknown } }): unknown;
};

/**
 * Adds a user supplied message while preserving the original assertion error as its cause.
 * @param error Thrown value or error being handled.
 * @param message Message or request payload to process.
 * @returns The value returned by this function (unknown).
 */
function customMessage(error: unknown, message?: string) {
  if (message === undefined || !(error instanceof Error)) {
    return error;
  }

  return new Error(message, { cause: error });
}

/**
 * Resolves supported matcher aliases to their canonical matcher names.
 * @param key Property or lookup key to inspect.
 * @returns The value returned by this function (string | symbol).
 */
function resolveMatcherName(key: string | symbol) {
  return isMatcherAlias(key) ? matcherAliases[key] : key;
}

/**
 * Checks whether a property key names one of the supported matcher aliases.
 * @param key Property or lookup key to inspect.
 * @returns The key is keyof typeof matcherAliases produced by isMatcherAlias.
 */
function isMatcherAlias(key: PropertyKey): key is keyof typeof matcherAliases {
  return Object.hasOwn(matcherAliases, key);
}

/**
 * Checks whether a value is a Chai assertion object.
 * @param value Value being processed.
 * @returns The value is Chai.Assertion produced by isAssertion.
 */
function isAssertion(value: unknown): value is Chai.Assertion {
  return value instanceof Assertion;
}

/**
 * Builds the proxy chain used to run hard or soft assertions on a value.
 * @param value Value being processed.
 * @param soft Whether assertion failures should be collected instead of thrown.
 * @param message Message or request payload to process.
 * @returns The value returned by this function (object).
 */
function createAssertionProxy(value: unknown, soft: boolean, message?: string) {
  /**
   * Records or throws an assertion failure according to the selected mode.
   * @param error Thrown value or error being handled.
   * @returns The value returned by this function (void).
   */
  function handleFailure(error: unknown) {
    const detail = customMessage(error, message);
    const context = assertions.getStore();

    if (!soft) {
      throw detail;
    }
    if (!context) {
      throw new Error('expect.soft must be used inside a running test', { cause: detail });
    }

    context.softErrors.push(detail);
  }

  /**
   * Runs an assertion action and captures synchronous or asynchronous failures.
   * @param action Function that produces the behavior result.
   * @returns The value returned by this function (unknown).
   */
  function runAssertion(action: () => unknown) {
    try {
      const result = action();

      if (!(result instanceof Promise)) {
        return result;
      }

      const pending = result.catch(handleFailure);

      if (soft) {
        assertions.getStore()?.pending.push(pending);
      }

      return pending;
    } catch (error) {
      return handleFailure(error);
    }
  }

  /**
   * Builds a proxy chain for assertions against promise outcomes.
   * @param mode Execution mode or behavior to apply.
   * @param negate Whether to invert the matcher result.
   * @returns The object produced by asyncChain.
   */
  function asyncChain(mode: 'resolves' | 'rejects', negate = false): object {
    return new Proxy(
      {},
      {
        /**
         * Resolves promise chain properties and invokes the selected matcher.
         * @param _ Unused value accepted to preserve a compatible function signature.
         * @param prop Property key or descriptor being copied.
         * @returns The value returned by this function (object | undefined).
         */
        get(_, prop) {
          if (prop === 'then') {
            return undefined;
          }
          if (prop === 'not') {
            return asyncChain(mode, !negate);
          }

          return (...args: unknown[]) =>
            runAssertion(async () => {
              const input = mode === 'rejects' && typeof value === 'function' ? value() : value;

              if (!input || typeof input.then !== 'function') {
                throw new TypeError(`Expected a promise for .${mode}`);
              }

              const outcome = await Promise.resolve(input).then(
                (received) => ({ mode: 'resolves', received }),
                (received) => ({ mode: 'rejects', received }),
              );

              if (outcome.mode !== mode) {
                throw new Error(
                  `Expected promise to ${mode.slice(0, -1)} but it ${mode === 'rejects' ? 'resolved' : 'rejected'}`,
                  { cause: outcome.received },
                );
              }

              return invokeMatcher(String(resolveMatcherName(prop)), outcome.received, args, negate, mode);
            });
        },
      },
    );
  }

  /**
   * Wraps Chai's assertion chain to intercept matcher access and failures.
   * @param owner Chai assertion that owns the current chain.
   * @returns The object produced by chain.
   */
  function chain(owner: Chai.Assertion): object {
    return new Proxy(owner, {
      /**
       * Wraps Chai chain values and intercepts matcher invocation.
       * @param target Destination object or runtime target to update.
       * @param key Property or lookup key to inspect.
       * @returns The value returned by this function (unknown).
       */
      get(target, key) {
        if (key === 'then') {
          return undefined;
        }
        if (key === 'resolves' || key === 'rejects') {
          return asyncChain(key);
        }
        if (key === 'not') {
          const inverse = chaiExpect(value);

          util.transferFlags(target, inverse);

          return chain(inverse.not);
        }

        const matcherName = resolveMatcherName(key);

        if (typeof matcherName === 'string' && hasMatcher(matcherName)) {
          return (...args: unknown[]) =>
            runAssertion(() =>
              invokeMatcher(matcherName, util.flag(target, 'object'), args, !!util.flag(target, 'negate')),
            );
        }

        const member = runAssertion(() => Reflect.get(target, matcherName));

        if (typeof member === 'function') {
          return new Proxy(member, {
            /**
             * apply.
             * @param method Snapshot assertion method name.
             * @param _ Unused value accepted to preserve a compatible function signature.
             * @param args Arguments supplied to the function or mock call.
             * @returns Returns a value of type unknown.
             */
            apply: (method, _, args) => runAssertion(() => Reflect.apply(method, target, args)),
          });
        }

        return isAssertion(member) ? chain(member) : member;
      },
    });
  }

  return chain(chaiExpect(value));
}

/**
 * Creates retrying matcher chains that repeatedly evaluate a callback.
 * @param callback Function to invoke for this operation.
 * @param options Settings that control this operation.
 * @returns The value returned by this function (object).
 */
function poll(callback: () => unknown, options: PollOptions = {}) {
  /**
   * proxy.
   * @param negate Whether to invert the matcher result.
   * @returns The object produced by proxy.
   */
  const proxy = (negate: boolean): object =>
    new Proxy(
      {},
      {
        /**
         * Builds a retrying matcher call, including its negated form.
         * @param _ Unused value accepted to preserve a compatible function signature.
         * @param key Property or lookup key to inspect.
         * @returns The value returned by this function (object | undefined).
         */
        get(_, key) {
          if (key === 'not') {
            return proxy(!negate);
          }
          if (key === 'then') {
            return undefined;
          }

          key = resolveMatcherName(key);

          return (...args: unknown[]) =>
            waitForResult(
              async () => {
                if (key === 'toThrow' || String(key).includes('Snapshot')) {
                  throw new TypeError(`Unsupported poll matcher: ${String(key)}`);
                }

                await invokeMatcher(String(key), await callback(), args, negate);
              },
              {
                ...options,
                message: options.message ?? `Assertion did not pass within ${options.timeout ?? 1000} ms`,
              },
              false,
            );
        },
      },
    );

  return proxy(false);
}

/**
 * Throws an assertion failure with the supplied message.
 * @param message Message or request payload to process.
 */
function fail(message = 'Assertion failed'): never {
  throw new Error(message);
}

const staticMethods = {
  /**
   * soft.
   * @param value Value being processed.
   * @param message Message or request payload to process.
   * @returns Returns a value of type RuntimeAssertion.
   */
  soft: (value: unknown, message?: string) => createAssertionProxy(value, true, message) as RuntimeAssertion,
  poll,
  assert,
  fail,
  /**
   * unreachable.
   * @param message Message or request payload to process.
   * @returns Returns no value; this function always throws.
   */
  unreachable: (message = 'Reached unreachable code') => fail(message),
  addSnapshotSerializer,
  /**
   * Creates an asymmetric matcher from a synchronous Standard Schema validator.
   * @param schema Standard Schema validator used by the matcher.
   * @returns The value returned by this function ({ $$typeof: symbol; asymmetricMatch(value: unknown): boolean; toAsymmetricMatcher: () => string; toString: () => string; }).
   */
  schemaMatching(schema: { '~standard': { validate(value: unknown): unknown } }) {
    return {
      $$typeof: Symbol.for('jest.asymmetricMatcher'),
      /**
       * Returns whether the schema accepts the received value.
       * @param value Value being processed.
       * @returns The value returned by this function (boolean).
       */
      asymmetricMatch(value: unknown) {
        const validation = schema['~standard'].validate(value);

        if (validation instanceof Promise) {
          throw new Error('schemaMatching requires a synchronous validator');
        }

        return !!validation && typeof validation === 'object' && !('issues' in validation && validation.issues);
      },
      toAsymmetricMatcher: () => 'SchemaMatching',
      toString: () => 'SchemaMatching',
    };
  },
};

const runtime = Object.assign(
  (value: unknown, message?: string) => createAssertionProxy(value, false, message) as RuntimeAssertion,
  assertionApi,
  staticMethods,
);

export const expect = runtime as typeof assertionApi & RuntimeExpect;
export { assert, should };
