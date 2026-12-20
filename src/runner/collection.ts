import { assertions, taskScope } from './context.js'
import type { Callback, Mode, Suite } from './types.js'

/** Creates an empty suite node for the collection tree. */
export function createSuite(name: string, mode: Mode, parent?: Suite, body?: Callback): Suite {
  return {
    kind: 'suite',
    name,
    mode,
    parent,
    body,
    children: [],
    hooks: { beforeAll: [], afterAll: [], beforeEach: [], afterEach: [] },
  }
}

/** Ensures registration happens in a file or suite collection, never in a running test. */
export function collect(): Suite {
  if (assertions.getStore()) {
    throw new Error('Tests and hooks must be registered during collection')
  }

  const scope = taskScope.getStore()

  if (!scope) throw new Error('Tests and hooks must be registered in a test file or setup file')

  return scope
}

/** Runs a test-file callback in a fresh root suite collection. */
export function withCollection<T>(callback: () => T): T {
  return taskScope.run(createSuite('', 'run'), callback)
}
