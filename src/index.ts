export { assert, expect, should } from './assertion.js'
export type { Matchers } from './assertion.js'
export { expectTypeOf } from 'expect-type'
export type { Mock, Mocked, MockedClass, MockedFunction, MockedObject, MockInstance } from './vi/spy.js'
export {
  afterAll,
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  it,
  onTestFinished,
  suiteApi as suite,
  test,
} from './runner.js'
export type { TestContext, TestOptions } from './runner.js'
export { vi, vitest } from './vi.js'

export function assertType<T>(_value: T): void {}
