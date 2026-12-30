import { types } from 'node:util';
import { resetConditions, resolveBehavior } from './conditions.js';

import type { Callable, FunctionLike, History, Mock, Mocked, MockedFunction } from './spy-types.js';
export type {
  FunctionLike,
  Mock,
  MockInstance,
  Mocked,
  MockedClass,
  MockedFunction,
  MockedObject,
} from './spy-types.js';

/**
 * Returns the supplied module with its mocked type; the value is unchanged at runtime.
 * @param value Value being processed.
 * @param options Settings that control this operation.
 * @returns The Mocked<T> produced by mocked.
 */
export function mocked<T>(value: T, options?: { shallow?: false }): Mocked<T>;
/**
 * Returns the supplied module with only its direct function properties mocked.
 * @param value Value being processed.
 * @param options Settings that control this operation.
 * @returns The T extends FunctionLike ? MockedFunction<T> : { [K in keyof T]: T[K] extends FunctionLike ? MockedFunction<T[K]> : T[K] } produced by mocked.
 */
export function mocked<T>(
  value: T,
  options: { shallow: true },
): T extends FunctionLike
  ? MockedFunction<T>
  : { [K in keyof T]: T[K] extends FunctionLike ? MockedFunction<T[K]> : T[K] };
/**
 * Runtime implementation preserves the original value.
 * @param value Value being processed.
 * @returns The value returned by this function (unknown).
 */
export function mocked(value: unknown) {
  return value;
}

export const settled = new WeakMap<object, { type: 'fulfilled' | 'rejected'; value: unknown }>();
const mocks = new WeakSet<object>();
const restoreCallbacks = new Set<() => void>();
let callHistories = new WeakMap<object, History<Callable>>();
let resetGeneration = 0;
let invocationOrder = 0;

/**
 * Checks whether a value was created by this module's mock factory.
 * @param value Value being processed.
 * @returns The value is Mock produced by isMockFunction.
 */
export function isMockFunction(value: unknown): value is Mock {
  return typeof value === 'function' && mocks.has(value);
}

/**
 * Clears recorded call histories while preserving implementations and behavior rules.
 * @returns Nothing.
 */
export function clearAllMocks() {
  callHistories = new WeakMap();
}

/**
 * Clears mock state and conditional behaviors, restoring original mock implementations.
 * @returns Nothing.
 */
export function resetAllMocks() {
  clearAllMocks();
  resetConditions();
  resetGeneration++;
}

/**
 * Restores properties replaced by spies in reverse registration order.
 * @returns Nothing.
 */
export function restoreAllMocks() {
  const pending = Array.from(restoreCallbacks);

  for (let i = pending.length - 1; i >= 0; i--) {
    pending[i]();
  }
}

/**
 * Creates a mock function with configurable implementation and call history.
 * @param implementation Mock implementation to install.
 * @returns The Mock<T> produced by fn.
 */
export function fn<T extends FunctionLike = Callable>(implementation?: T): Mock<T>;
/**
 * Creates an untyped mock function for a runtime implementation.
 * @param implementation Mock implementation to install.
 * @returns The FunctionLike produced by fn.
 */
export function fn(implementation?: FunctionLike): FunctionLike {
  let observedResetGeneration = resetGeneration;
  let currentImplementation = implementation;
  let oneTimeImplementations: FunctionLike[] = [];
  let mockLabel = 'jest.fn()';

  /**
   * Resets implementation state when the global mock generation changes.
   * @returns Nothing.
   */
  function refreshAfterReset() {
    if (observedResetGeneration !== resetGeneration) {
      observedResetGeneration = resetGeneration;
      // As in Vitest 3+, a reset returns to the implementation given to vi.fn(), not to nothing.
      currentImplementation = implementation;
      oneTimeImplementations = [];
      mockLabel = 'jest.fn()';
    }
  }

  /**
   * Returns or creates this mock's call history record.
   * @returns The History<Callable> produced by getCallHistory.
   */
  function getCallHistory(): History<Callable> {
    let state = callHistories.get(mock);

    if (!state) {
      state = { calls: [], contexts: [], instances: [], results: [], invocationCallOrder: [] };
      callHistories.set(mock, state);
    }

    return state;
  }

  /**
   * Records one call and applies the next matching or configured implementation.
   * @param this Receiver value used as the function context.
   * @param args Arguments supplied to the function or mock call.
   * @returns The value returned by this function (any).
   */
  function mock(this: unknown, ...args: unknown[]) {
    refreshAfterReset();
    const state = getCallHistory();
    const index = state.calls.length;

    state.calls.push(args);
    state.lastCall = args;
    state.contexts.push(this);
    state.instances.push(this);
    state.invocationCallOrder.push(++invocationOrder);
    state.results.push({ type: 'incomplete', value: undefined });

    try {
      const action = resolveBehavior(mock, this, args) ?? oneTimeImplementations.shift() ?? currentImplementation;
      const returnedValue = action && Reflect.apply(action, this, args);

      state.results[index] = { type: 'return', value: returnedValue };

      if (types.isPromise(returnedValue) && !settled.has(returnedValue)) {
        // Record settlement for mock inspection while returning the original promise unchanged.
        void returnedValue.then(
          (value) => {
            settled.set(returnedValue, { type: 'fulfilled', value });
          },
          (value) => {
            settled.set(returnedValue, { type: 'rejected', value });
          },
        );
      }

      return returnedValue;
    } catch (error) {
      state.results[index] = { type: 'throw', value: error };

      throw error;
    }
  }

  /**
   * Sets the persistent implementation or queues a one time implementation.
   * @param action Function that produces the behavior result.
   * @param once Whether the configured behavior is limited to one call.
   * @returns The value returned by this function ((this: unknown, ...args: unknown[]) => any).
   */
  function configureImplementation(action: FunctionLike, once = false) {
    refreshAfterReset();

    if (once) {
      oneTimeImplementations.push(action);
    } else {
      currentImplementation = action;
    }

    return mock;
  }

  /** Clears call history and restores this mock's initial implementation. */
  function reset() {
    callHistories.delete(mock);
    resetConditions(mock);
    observedResetGeneration = -1;
    refreshAfterReset();

    return mock;
  }

  Object.defineProperty(mock, 'mock', { get: getCallHistory });
  Object.defineProperty(mock, 'length', { value: implementation?.length ?? 0 });
  mocks.add(mock);

  return Object.assign(mock, {
    _isMockFunction: true,
    /** Returns the mock's configured display name. */
    getMockName() {
      refreshAfterReset();

      return mockLabel;
    },
    /** Returns the mock's current persistent implementation. */
    getMockImplementation() {
      refreshAfterReset();

      return currentImplementation;
    },
    /**
     * Sets the display name used for this mock.
     * @param label Name included in user-facing diagnostics.
     * @returns The value returned by this function ((this: unknown, ...args: unknown[]) => any).
     */
    mockName(label: string) {
      refreshAfterReset();
      mockLabel = label;

      return mock;
    },
    /** Clears this mock's recorded calls without changing its implementation. */
    mockClear() {
      callHistories.delete(mock);

      return mock;
    },
    mockReset: reset,
    mockRestore: () => {
      reset();
    },
    /**
     * mock implementation.
     * @param action Function that produces the behavior result.
     * @returns Returns a value of type (this: unknown, ...args: unknown[]) => any.
     */
    mockImplementation: (action: FunctionLike) => configureImplementation(action),
    /**
     * mock implementation once.
     * @param action Function that produces the behavior result.
     * @returns Returns a value of type (this: unknown, ...args: unknown[]) => any.
     */
    mockImplementationOnce: (action: FunctionLike) => configureImplementation(action, true),
    mockReturnThis: () =>
      /**
       * function.
       * @param this Receiver value used as the function context.
       * @returns The value produced by this function.
       */
      configureImplementation(function (this: unknown) {
        return this;
      }),
    /**
     * mock return value.
     * @param value Value being processed.
     * @returns Returns a value of type (this: unknown, ...args: unknown[]) => any.
     */
    mockReturnValue: (value: unknown) => configureImplementation(() => value),
    /**
     * mock return value once.
     * @param value Value being processed.
     * @returns Returns a value of type (this: unknown, ...args: unknown[]) => any.
     */
    mockReturnValueOnce: (value: unknown) => configureImplementation(() => value, true),
    /**
     * mock resolved value.
     * @param value Value being processed.
     * @returns Returns a value of type (this: unknown, ...args: unknown[]) => any.
     */
    mockResolvedValue: (value: unknown) => configureImplementation(() => Promise.resolve(value)),
    /**
     * mock resolved value once.
     * @param value Value being processed.
     * @returns Returns a value of type (this: unknown, ...args: unknown[]) => any.
     */
    mockResolvedValueOnce: (value: unknown) => configureImplementation(() => Promise.resolve(value), true),
    /**
     * mock rejected value.
     * @param reason Reason included in the resulting diagnostic.
     * @returns Returns a value of type (this: unknown, ...args: unknown[]) => any.
     */
    mockRejectedValue: (reason: unknown) => configureImplementation(() => Promise.reject(reason)),
    /**
     * mock rejected value once.
     * @param reason Reason included in the resulting diagnostic.
     * @returns Returns a value of type (this: unknown, ...args: unknown[]) => any.
     */
    mockRejectedValueOnce: (reason: unknown) => configureImplementation(() => Promise.reject(reason), true),
    /**
     * Temporarily replaces the implementation for the duration of a callback.
     * @param action Function that produces the behavior result.
     * @param callback Function to invoke for this operation.
     * @returns The value returned by this function (Promise<undefined> | undefined).
     */
    withImplementation(action: FunctionLike, callback: () => unknown) {
      refreshAfterReset();
      const previous = currentImplementation;
      const pending = oneTimeImplementations;

      currentImplementation = action;
      oneTimeImplementations = [];

      /**
       * Restores the implementation and queued one time behaviors after the callback.
       * @returns Nothing.
       */
      function restore() {
        currentImplementation = previous;
        oneTimeImplementations = pending;
      }

      try {
        const callbackResult = callback();

        if (types.isPromise(callbackResult)) {
          return callbackResult.then(() => undefined).finally(restore);
        }
      } catch (error) {
        restore();

        throw error;
      }

      restore();
    },
  });
}

/**
 * Replaces an object's method or accessor with a tracked mock and returns a restoration handle.
 * @param object Object whose property is inspected or replaced.
 * @param key Property or lookup key to inspect.
 * @param access Accessor kind to spy on: getter or setter.
 * @returns The Mock<() => T[K]> produced by spyOn.
 */
export function spyOn<T extends object, K extends keyof T>(object: T, key: K, access: 'get'): Mock<() => T[K]>;
/**
 * Creates a spy for a property setter.
 * @param object Object whose property is inspected or replaced.
 * @param key Property or lookup key to inspect.
 * @param access Accessor kind to spy on: getter or setter.
 * @returns The Mock<(value: T[K]) => void> produced by spyOn.
 */
export function spyOn<T extends object, K extends keyof T>(
  object: T,
  key: K,
  access: 'set',
): Mock<(value: T[K]) => void>;
/**
 * Creates a spy for a method property.
 * @param object Object whose property is inspected or replaced.
 * @param key Property or lookup key to inspect.
 * @returns The Mock<Extract<T[K], FunctionLike>> produced by spyOn.
 */
export function spyOn<T extends object, K extends keyof T>(object: T, key: K): Mock<Extract<T[K], FunctionLike>>;
/**
 * Finds and replaces the requested method or accessor with a mock.
 * @param object Object whose property is inspected or replaced.
 * @param key Property or lookup key to inspect.
 * @param access Accessor kind to spy on: getter or setter.
 * @returns The value returned by this function (Mock<Callable>).
 */
export function spyOn(object: object, key: PropertyKey, access?: 'get' | 'set') {
  const own = Object.getOwnPropertyDescriptor(object, key);
  let descriptor = own;

  for (let parent = Object.getPrototypeOf(object); !descriptor && parent; parent = Object.getPrototypeOf(parent)) {
    descriptor = Object.getOwnPropertyDescriptor(parent, key);
  }

  if (!descriptor) {
    throw new TypeError(`Property ${String(key)} does not exist`);
  }

  const original = access ? descriptor[access] : Reflect.get(object, key);

  if (isMockFunction(original)) {
    return original;
  }
  if (typeof original !== 'function') {
    throw new TypeError(`Expected ${String(key)} to be a function`);
  }

  /**
   * function.
   * @param this Receiver value used as the function context.
   * @param args Arguments supplied to the function or mock call.
   * @returns The value produced by this function.
   */
  const spy = fn(function (this: unknown, ...args: unknown[]) {
    return Reflect.apply(original, this, args);
  });
  const slot = access ?? (descriptor.get ? 'get' : 'value');
  const replacement = !access && descriptor.get ? () => spy : spy;

  Object.defineProperty(object, key, { ...descriptor, configurable: own?.configurable ?? true, [slot]: replacement });

  /**
   * Restores the original property if this spy still owns the installed slot.
   * @returns Nothing.
   */
  function restore() {
    const installed = Object.getOwnPropertyDescriptor(object, key);

    // A timer or another spy may already have replaced this property.
    if (installed?.[slot] === replacement) {
      if (own) {
        Object.defineProperty(object, key, { ...installed, [slot]: own[slot] });
      } else if (!Reflect.deleteProperty(object, key)) {
        throw new TypeError(`Cannot restore ${String(key)}`);
      }
    }

    restoreCallbacks.delete(restore);
  }

  restoreCallbacks.add(restore);
  spy.mockRestore = () => {
    spy.mockReset();
    restore();
  };

  return spy;
}
