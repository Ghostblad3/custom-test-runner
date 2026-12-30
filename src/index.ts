export { assert, expect, should } from './assertion/expect.js';
export type { Matchers } from './assertion/expect.js';
export { expectTypeOf } from 'expect-type';
export type { Mock, Mocked, MockedClass, MockedFunction, MockedObject, MockInstance } from './vi/spy.js';
export { it, test } from './runner/test-api.js';
export {
  afterAll,
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  onTestFinished,
  suiteApi as suite,
} from './runner/suite-api.js';
export type { TestContext, TestOptions } from './runner/types.js';
export { vi, vitest } from './vi/api.js';

/**
 * Checks a value's TypeScript type at compile time without adding runtime work.
 * @param _value Value whose type should be checked.
 * @returns Nothing; the function is erased by optimization and has no runtime effect.
 */
export function assertType<T>(_value: T): void {}
