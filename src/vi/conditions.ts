import { equals } from '../assertion/equality.js';
import type { FunctionLike, MockInstance } from './spy.js';

type Action = (args: unknown[]) => unknown;
type Unmatched = 'throw' | 'passthrough' | ((...args: unknown[]) => unknown);
type Limit = { times?: number };

interface Behavior {
  args: unknown[];
  action: Action;
  limit: number;
  calls: number;
}

interface Chain {
  behaviors: Behavior[];
  onUnmatched: Unmatched;
  generation: number;
}

let conditions = new WeakMap<object, Chain[]>();
let generation = 0;
const handles = new WeakMap<object, Chain>();

/**
 * Clears registered conditional behaviors for one mock or resets all behavior generations.
 * @param mock Mock whose conditions should be cleared; omit to invalidate every chain.
 * @returns Nothing.
 */
export function resetConditions(mock?: object) {
  if (mock) {
    for (const chain of conditions.get(mock) ?? []) {
      chain.behaviors.length = 0;
    }

    conditions.delete(mock);
  } else {
    conditions = new WeakMap();
    generation++;
  }
}

/**
 * Finds the newest available behavior matching a mock call.
 * @param mock Mock function whose behavior chains are checked.
 * @param receiver `this` value supplied to the mock call.
 * @param args Arguments supplied to the mock call.
 * @returns A thunk that runs the matching behavior, or `undefined` when no chain applies.
 */
export function resolveBehavior(mock: object, receiver: unknown, args: unknown[]) {
  const chains = conditions.get(mock);

  if (!chains) {
    return;
  }

  for (let index = chains.length - 1; index >= 0; index--) {
    const chain = chains[index];

    for (let step = chain.behaviors.length - 1; step >= 0; step--) {
      const behavior = chain.behaviors[step];

      if (behavior.calls < behavior.limit && equals(behavior.args, args)) {
        behavior.calls++;

        return () => behavior.action(args);
      }
    }

    if (chain.onUnmatched === 'throw') {
      return () => {
        throw new Error('No matching vi.when behavior for this call');
      };
    }
    if (typeof chain.onUnmatched === 'function') {
      const handler = chain.onUnmatched;

      return () => Reflect.apply(handler, receiver, args);
    }
  }
}

/**
 * Checks whether every behavior in a vi.when chain has reached its call limit.
 * @param value Candidate chain handle returned by `vi.when`.
 * @returns Whether the chain is current, nonempty, and all behavior limits are exhausted.
 * @throws {TypeError} If `value` is not a chain handle.
 */
export function mockExhausted(value: unknown) {
  if (!value || typeof value !== 'object') {
    throw new TypeError('Expected a vi.when chain');
  }

  const chain = handles.get(value);

  if (!chain) {
    throw new TypeError('Expected a vi.when chain');
  }

  return (
    chain.generation === generation &&
    chain.behaviors.length > 0 &&
    chain.behaviors.every((behavior) => behavior.calls >= (behavior.limit === Infinity ? 1 : behavior.limit))
  );
}

/**
 * Registers ordered argument-based behaviors for a mock function.
 * @param mock Mock function whose matching calls will use the configured behaviors.
 * @param options Controls calls that do not match a behavior; defaults to passthrough.
 * @returns A chain handle with `calledWith` and result configuration methods.
 */
export function when<T extends FunctionLike>(mock: MockInstance<T>, options: { onUnmatched?: Unmatched } = {}) {
  const chain: Chain = { behaviors: [], onUnmatched: options.onUnmatched ?? 'passthrough', generation };
  const existing = conditions.get(mock) ?? [];

  existing.push(chain);
  conditions.set(mock, existing);

  /**
   * Begins a behavior chain for the specified call arguments.
   * @param args Arguments that a mock invocation must match.
   * @returns A handle for adding a return, throw, resolve, or reject behavior.
   */
  function calledWith(...args: unknown[]) {
    /**
     * Adds one result behavior with the supplied per-call limit.
     * @param action Function that produces the configured call result.
     * @param limit Optional maximum number of matching calls.
     * @returns The chain handle for further configuration.
     */
    function add(action: Action, limit?: Limit) {
      const times = limit?.times ?? Infinity;

      if (times !== Infinity && (!Number.isSafeInteger(times) || times < 1)) {
        throw new RangeError('times must be a positive integer');
      }

      chain.behaviors.push({ args, action, limit: times, calls: 0 });

      return handle;
    }

    const handle = {
      calledWith,
      /**
       * then return.
       * @param value Value being processed.
       * @param limit Maximum number of matching calls.
       * @returns Returns a value of type { calledWith: (...args: unknown[]) => any; thenReturn: (value: ReturnType<T>, limit?: Limit) => any; thenReturnOnce: (value: ReturnType<T>) => any; thenThrow: (error: unknown, limit?: Limit) => any; thenThrowOnce: (error: unknown) => any; thenResolve: (value: Awaited<ReturnType<T>>, limit?: Limit) => any; thenResolveOnce: (value: Awaited<ReturnType<T>>) => any; thenReject: (error: unknown, limit?: Limit) => any; thenRejectOnce: (error: unknown) => any; }.
       */
      thenReturn: (value: ReturnType<T>, limit?: Limit) => add(() => value, limit),
      /**
       * then return once.
       * @param value Value being processed.
       * @returns Returns a value of type { calledWith: (...args: unknown[]) => any; thenReturn: (value: ReturnType<T>, limit?: Limit) => any; thenReturnOnce: (value: ReturnType<T>) => any; thenThrow: (error: unknown, limit?: Limit) => any; thenThrowOnce: (error: unknown) => any; thenResolve: (value: Awaited<ReturnType<T>>, limit?: Limit) => any; thenResolveOnce: (value: Awaited<ReturnType<T>>) => any; thenReject: (error: unknown, limit?: Limit) => any; thenRejectOnce: (error: unknown) => any; }.
       */
      thenReturnOnce: (value: ReturnType<T>) => add(() => value, { times: 1 }),
      /**
       * then throw.
       * @param error Thrown value or error being handled.
       * @param limit Maximum number of matching calls.
       * @returns Returns a value of type { calledWith: (...args: unknown[]) => any; thenReturn: (value: ReturnType<T>, limit?: Limit) => any; thenReturnOnce: (value: ReturnType<T>) => any; thenThrow: (error: unknown, limit?: Limit) => any; thenThrowOnce: (error: unknown) => any; thenResolve: (value: Awaited<ReturnType<T>>, limit?: Limit) => any; thenResolveOnce: (value: Awaited<ReturnType<T>>) => any; thenReject: (error: unknown, limit?: Limit) => any; thenRejectOnce: (error: unknown) => any; }.
       */
      thenThrow: (error: unknown, limit?: Limit) =>
        add(() => {
          throw error;
        }, limit),
      /**
       * then throw once.
       * @param error Thrown value or error being handled.
       * @returns Returns a value of type { calledWith: (...args: unknown[]) => any; thenReturn: (value: ReturnType<T>, limit?: Limit) => any; thenReturnOnce: (value: ReturnType<T>) => any; thenThrow: (error: unknown, limit?: Limit) => any; thenThrowOnce: (error: unknown) => any; thenResolve: (value: Awaited<ReturnType<T>>, limit?: Limit) => any; thenResolveOnce: (value: Awaited<ReturnType<T>>) => any; thenReject: (error: unknown, limit?: Limit) => any; thenRejectOnce: (error: unknown) => any; }.
       */
      thenThrowOnce: (error: unknown) =>
        add(
          () => {
            throw error;
          },
          { times: 1 },
        ),
      /**
       * then resolve.
       * @param value Value being processed.
       * @param limit Maximum number of matching calls.
       * @returns Returns a value of type { calledWith: (...args: unknown[]) => any; thenReturn: (value: ReturnType<T>, limit?: Limit) => any; thenReturnOnce: (value: ReturnType<T>) => any; thenThrow: (error: unknown, limit?: Limit) => any; thenThrowOnce: (error: unknown) => any; thenResolve: (value: Awaited<ReturnType<T>>, limit?: Limit) => any; thenResolveOnce: (value: Awaited<ReturnType<T>>) => any; thenReject: (error: unknown, limit?: Limit) => any; thenRejectOnce: (error: unknown) => any; }.
       */
      thenResolve: (value: Awaited<ReturnType<T>>, limit?: Limit) => add(() => Promise.resolve(value), limit),
      /**
       * then resolve once.
       * @param value Value being processed.
       * @returns Returns a value of type { calledWith: (...args: unknown[]) => any; thenReturn: (value: ReturnType<T>, limit?: Limit) => any; thenReturnOnce: (value: ReturnType<T>) => any; thenThrow: (error: unknown, limit?: Limit) => any; thenThrowOnce: (error: unknown) => any; thenResolve: (value: Awaited<ReturnType<T>>, limit?: Limit) => any; thenResolveOnce: (value: Awaited<ReturnType<T>>) => any; thenReject: (error: unknown, limit?: Limit) => any; thenRejectOnce: (error: unknown) => any; }.
       */
      thenResolveOnce: (value: Awaited<ReturnType<T>>) => add(() => Promise.resolve(value), { times: 1 }),
      /**
       * then reject.
       * @param error Thrown value or error being handled.
       * @param limit Maximum number of matching calls.
       * @returns Returns a value of type { calledWith: (...args: unknown[]) => any; thenReturn: (value: ReturnType<T>, limit?: Limit) => any; thenReturnOnce: (value: ReturnType<T>) => any; thenThrow: (error: unknown, limit?: Limit) => any; thenThrowOnce: (error: unknown) => any; thenResolve: (value: Awaited<ReturnType<T>>, limit?: Limit) => any; thenResolveOnce: (value: Awaited<ReturnType<T>>) => any; thenReject: (error: unknown, limit?: Limit) => any; thenRejectOnce: (error: unknown) => any; }.
       */
      thenReject: (error: unknown, limit?: Limit) => add(() => Promise.reject(error), limit),
      /**
       * then reject once.
       * @param error Thrown value or error being handled.
       * @returns Returns a value of type { calledWith: (...args: unknown[]) => any; thenReturn: (value: ReturnType<T>, limit?: Limit) => any; thenReturnOnce: (value: ReturnType<T>) => any; thenThrow: (error: unknown, limit?: Limit) => any; thenThrowOnce: (error: unknown) => any; thenResolve: (value: Awaited<ReturnType<T>>, limit?: Limit) => any; thenResolveOnce: (value: Awaited<ReturnType<T>>) => any; thenReject: (error: unknown, limit?: Limit) => any; thenRejectOnce: (error: unknown) => any; }.
       */
      thenRejectOnce: (error: unknown) => add(() => Promise.reject(error), { times: 1 }),
    };

    handles.set(handle, chain);

    return handle;
  }

  const handle = { calledWith };

  handles.set(handle, chain);

  return handle;
}
