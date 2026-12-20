import { collect, createSuite } from './collection.js'
import type { Callback, Hook, Mode, TestCallback } from './types.js'
import { assertions } from './context.js'
import { modifiers } from './modifiers.js'

/** Registers a suite node to be evaluated during collection. */
function registerSuite(mode: Mode) {
  return (name: string, body?: Callback) => {
    const parent = collect()

    parent.children.push(createSuite(name, mode, parent, mode === 'todo' ? undefined : body))
  }
}

/** Registers suites and exposes the `suite` alias. */
export const describe = modifiers(registerSuite)
export const suiteApi = describe

/** Registers a hook on the currently collecting suite. */
function hook(name: Hook) {
  return (callback: Callback, timeout?: number) => collect().hooks[name].push({ callback, timeout })
}

export const beforeAll = hook('beforeAll')
export const beforeEach = hook('beforeEach')
export const afterEach = hook('afterEach')
export const afterAll = hook('afterAll')

/** Registers cleanup to run after afterEach hooks, in reverse registration order. */
export function onTestFinished(callback: TestCallback): void {
  const scope = assertions.getStore()

  if (!scope?.acceptingCleanup) throw new Error('onTestFinished must be registered during a test')

  scope.finished.push(callback)
}
