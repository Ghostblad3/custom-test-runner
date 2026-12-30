import { collect, createSuite } from './collection.js';
import type { Callback, Hook, Mode, TestCallback } from './types.js';
import { assertions } from './context.js';
import { modifiers } from './modifiers.js';

/**
 * Registers a suite node to be evaluated during collection.
 * @param mode Execution mode assigned to the suite.
 * @returns A function that registers a named suite and its optional declaration callback.
 */
function registerSuite(mode: Mode) {
  return (name: string, body?: Callback) => {
    const parent = collect();

    parent.children.push(createSuite(name, mode, parent, mode === 'todo' ? undefined : body));
  };
}

/** Registers suites and exposes the `suite` alias. */
export const describe = modifiers(registerSuite);
export const suiteApi = describe;

/**
 * Registers a hook on the currently collecting suite.
 * @param name Lifecycle phase whose hook list receives the callback.
 * @returns A function that registers a callback with an optional timeout.
 */
function hook(name: Hook) {
  /** Adds a callback to the active suite's selected hook list. */
  /**
   * register hook.
   * @param callback Function to invoke for this operation.
   * @param timeout Maximum duration in milliseconds.
   * @returns Returns nothing.
   */
  return function registerHook(callback: Callback, timeout?: number) {
    collect().hooks[name].push({ callback, timeout });
  };
}

export const beforeAll = hook('beforeAll');
export const beforeEach = hook('beforeEach');
export const afterEach = hook('afterEach');
export const afterAll = hook('afterAll');

/**
 * Registers cleanup to run after afterEach hooks, in reverse registration order.
 * @param callback Cleanup callback invoked with the current test context.
 * @returns Nothing. Throws if called outside an active test or after cleanup registration closes.
 */
export function onTestFinished(callback: TestCallback): void {
  const scope = assertions.getStore();

  if (!scope?.acceptingCleanup) {
    throw new Error('onTestFinished must be registered during a test');
  }

  scope.finished.push(callback);
}
