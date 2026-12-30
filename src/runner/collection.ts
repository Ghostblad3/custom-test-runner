import { assertions, taskScope } from './context.js';
import type { Callback, Mode, Suite } from './types.js';

/**
 * Creates an empty suite node for the collection tree.
 * @param name Suite display name.
 * @param mode Execution modifier applied to this suite.
 * @param parent Containing suite, if this is a nested suite.
 * @param body Optional suite declaration callback.
 * @returns A suite with empty children and hook lists.
 */
export function createSuite(name: string, mode: Mode, parent?: Suite, body?: Callback): Suite {
  return {
    kind: 'suite',
    name,
    mode,
    parent,
    body,
    children: [],
    hooks: { beforeAll: [], afterAll: [], beforeEach: [], afterEach: [] },
  };
}

/**
 * Ensures registration happens in a file or suite collection, never in a running test.
 * @returns The active suite collecting tests and hooks.
 * @throws If called during test execution or outside file collection.
 */
export function collect(): Suite {
  if (assertions.getStore()) {
    throw new Error('Tests and hooks must be registered during collection');
  }

  const scope = taskScope.getStore();

  if (!scope) {
    throw new Error('Tests and hooks must be registered in a test file or setup file');
  }

  return scope;
}

/**
 * Runs a test-file callback in a fresh root suite collection.
 * @param callback File or setup callback that declares tests and hooks.
 * @returns The callback's result.
 */
export function withCollection<T>(callback: () => T): T {
  return taskScope.run(createSuite('', 'run'), callback);
}
