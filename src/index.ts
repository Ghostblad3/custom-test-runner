export { assert, expect, should } from './assertion.js';
export type { Matchers } from './assertion.js';
export { expectTypeOf } from 'expect-type';
export type { Mock, Mocked, MockedClass, MockedFunction, MockedObject, MockInstance } from './vi/spy.js';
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
} from './runner.js';
export type { TestContext, TestOptions } from './runner.js';
export { vi, vitest } from './vi.js';

/**
 * Checks a value's TypeScript type at compile time without adding runtime work.
 * @param _value Value whose type should be checked.
 * @returns Nothing; the function is erased by optimization and has no runtime effect.
 */
export function assertType<T>(_value: T): void {}
