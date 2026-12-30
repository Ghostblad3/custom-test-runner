/** Function executed while declaring a suite or hook. */
export type Callback = () => unknown;
/** Function executed for a test, with its cleanup registration context. */
export type TestCallback = (context: TestContext) => unknown;
/** Whether a test or suite runs, skips, is selected exclusively, or is a todo. */
export type Mode = 'run' | 'skip' | 'only' | 'todo';
/** Lifecycle hook phase. */
export type Hook = 'beforeAll' | 'afterAll' | 'beforeEach' | 'afterEach';
/** Arguments supplied to a parameterized test row. */
export type Arguments = readonly unknown[];

/** Shared name, execution mode, and parent metadata for a suite or test. */
export interface Entry {
  /** Display name used in reports and filtering. */
  name: string;
  /** Effective declaration modifier. */
  mode: Mode;
  /** Distinguishes suites from tests when the entry is not narrowed by type. */
  kind?: 'suite' | 'test';
  /** Containing suite, when the entry is nested. */
  parent?: Suite;
}

export interface Task extends Entry {
  /** Marks this entry as a test task. */
  kind: 'test';
  /** Test body, omitted for declarations such as `todo`. */
  body?: TestCallback;
  /** Per-test timeout override in milliseconds. */
  timeout?: number;
  /** Number of additional attempts after a failed attempt. */
  retries: number;
}

/** Per-test timeout and retry overrides. */
export interface TestOptions {
  /** Test timeout in milliseconds. */
  timeout?: number;
  /** Additional attempts after the first failed attempt. */
  retry?: number;
}

export interface Suite extends Entry {
  /** Marks this entry as a suite. */
  kind: 'suite';
  /** Suite declaration callback. */
  body?: Callback;
  /** Nested suites and tests in declaration order. */
  children: (Suite | Task)[];
  /** Hooks grouped by lifecycle phase in registration order. */
  hooks: Record<Hook, { callback: Callback; timeout?: number }[]>;
}

/** Outcome and optional error messages for one test. */
export interface TestResult {
  /** Full display name of the test. */
  name: string;
  /** Final state after execution and retry handling. */
  status: 'passed' | 'failed' | 'skipped' | 'todo';
  /** Formatted failure messages, present when the test failed. */
  errors?: string[];
}

export interface AssertionContext {
  /** Soft assertion failures collected for the current test. */
  softErrors: unknown[];
  /** Async assertions that must settle before the test completes. */
  pending: Promise<void>[];
  /** Current test name used in assertion error messages. */
  name: string;
  /** Cleanup callbacks registered by this test. */
  finished: TestCallback[];
  /** Whether cleanup callbacks can still be registered. */
  acceptingCleanup: boolean;
}

export interface TestContext {
  /** Registers cleanup to run after this test, including after a failure. */
  onTestFinished: (callback: TestCallback) => void;
}
