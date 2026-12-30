import { assertionApi, assertionErrors } from '../assertion/runtime.js';
import { vi } from '../vi/api.js';
import { snapshotCheckpoint } from '../snapshots/manager.js';
import { assertions } from './context.js';
import { fullName } from './names.js';
import type { AssertionContext, Hook, Suite, Task, TestContext, TestResult } from './types.js';
import type { RunOptions } from './run-options.js';
import { errorText } from './error-format.js';
import { within } from './timeout.js';
import { onTestFinished } from './suite-api.js';

const realSetImmediate = globalThis.setImmediate;

/**
 * Executes hooks in registration order, stopping after the first setup failure.
 * @param suite Suite whose hooks will run.
 * @param type Lifecycle phase to execute.
 * @param errors Array that receives thrown hook errors.
 * @param hookTimeout Default hook timeout in milliseconds, used when a hook has no override.
 * @returns Resolves after all applicable hooks finish; hook errors are appended to `errors`.
 */
export async function runHooks(suite: Suite, type: Hook, errors: unknown[], hookTimeout: number): Promise<void> {
  const hooks = suite.hooks[type];

  for (let i = 0, n = hooks.length; i < n; i++) {
    const { callback, timeout } = hooks[i];

    try {
      await within(callback, timeout ?? hookTimeout, type);
    } catch (error) {
      errors.push(error);

      if (type.startsWith('before')) {
        break;
      }
    }
  }
}

/**
 * Runs one test through its retries, lifecycle hooks, cleanup callbacks, and assertions.
 * @param task Test task and its callback, timeout, and retry settings.
 * @param chain Containing suites ordered from outermost to innermost.
 * @param inheritedErrors Errors from suite setup that prevent the test body from running.
 * @param options Runner timeouts and mock cleanup settings.
 * @returns The test's final passed or failed result, including formatted errors on failure.
 */
export async function runTestWithRetries(
  task: Task,
  chain: Suite[],
  inheritedErrors: unknown[],
  options: RunOptions,
): Promise<TestResult> {
  const name = fullName(task);
  let errors = [...inheritedErrors];

  for (let attempt = 0; !inheritedErrors.length && attempt <= task.retries; attempt++) {
    errors = [];

    // Retry attempts roll back snapshots written by an attempt that did not pass.
    const rollbackSnapshots = attempt < task.retries ? snapshotCheckpoint() : undefined;
    const scope: AssertionContext = {
      softErrors: [],
      pending: [],
      name,
      finished: [],
      acceptingCleanup: true,
    };
    const context: TestContext = { onTestFinished };

    assertionApi.setState({
      assertionCalls: 0,
      numPassingAsserts: 0,
      expectedAssertionsNumber: null,
      isExpectingAssertions: false,
      suppressedErrors: [],
      currentTestName: name,
    });

    await assertions.run(scope, async () => {
      if (options.clearMocks) {
        vi.clearAllMocks();
      }
      if (options.restoreMocks) {
        vi.restoreAllMocks();
      }

      const enteredSuites: Suite[] = [];

      for (let index = 0, length = chain.length; index < length; index++) {
        const owner = chain[index];

        enteredSuites.push(owner);

        if (owner.hooks.beforeEach.length) {
          await runHooks(owner, 'beforeEach', errors, options.hookTimeout);
        }

        if (errors.length) {
          break;
        }
      }

      if (!errors.length && task.body) {
        try {
          await within(() => task.body?.(context), task.timeout ?? options.testTimeout, name);
        } catch (error) {
          errors.push(error);
        }
      }

      for (let i = enteredSuites.length - 1; i >= 0; i--) {
        const owner = enteredSuites[i];

        if (owner.hooks.afterEach.length) {
          await runHooks(owner, 'afterEach', errors, options.hookTimeout);
        }
      }

      scope.acceptingCleanup = false;

      for (let i = scope.finished.length - 1; i >= 0; i--) {
        const callback = scope.finished[i];

        await within(() => callback(context), options.hookTimeout, 'onTestFinished').catch((error) =>
          errors.push(error),
        );
      }

      if (scope.pending.length) {
        await within(() => Promise.all(scope.pending), options.testTimeout, name).catch((error) => errors.push(error));
      }

      errors.push(...scope.softErrors, ...assertionErrors());
      // Let async work this test started (for example a save chain that outlives its assertions) settle
      // before the next test begins, as Vitest's inter-test scheduling allows.
      await new Promise<void>((resolve) => realSetImmediate(resolve));
    });

    if (!errors.length) {
      break;
    }

    rollbackSnapshots?.();
  }

  return errors.length ? { name, status: 'failed', errors: errors.map(errorText) } : { name, status: 'passed' };
}
