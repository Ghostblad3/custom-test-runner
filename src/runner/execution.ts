import { taskScope } from './context.js';
import { collect } from './collection.js';
import { fullName, lineage } from './names.js';
import type { Entry, Suite, Task, TestResult } from './types.js';
import { errorText } from './error-format.js';
import { within } from './timeout.js';
import { runHooks, runTestWithRetries } from './test-execution.js';
import type { RunOptions } from './run-options.js';
import { createRandom, shuffleInPlace } from './shuffle.js';

/**
 * Evaluates deferred suite callbacks so async suite registration is complete.
 * @param suite Suite whose tests, hooks, or metadata are being processed.
 * @param hookTimeout Default hook timeout in milliseconds.
 * @returns The Promise<void> produced by collectSuites.
 */
async function collectSuites(suite: Suite, hookTimeout: number): Promise<void> {
  const body = suite.body;

  if (body) {
    await within(() => taskScope.run(suite, body), hookTimeout, `Collection of ${fullName(suite)}`);
  }

  const children = suite.children;

  for (let i = 0, n = children.length; i < n; i++) {
    const entry = children[i];

    if (entry.kind === 'suite') {
      await collectSuites(entry, hookTimeout);
    }
  }
}

/**
 * Shuffles the children of every suite (not the hooks) with one seeded generator, so a seed replays the same order.
 * @param suite Suite whose tests, hooks, or metadata are being processed.
 * @param random Random number source used for ordering.
 * @returns Nothing.
 */
function shuffleSuites(suite: Suite, random: () => number): void {
  shuffleInPlace(suite.children, random);

  for (const entry of suite.children) {
    if (entry.kind === 'suite') {
      shuffleSuites(entry, random);
    }
  }
}

/**
 * Flattens nested suite trees while retaining each test's parent chain.
 * @param suite Suite whose tests, hooks, or metadata are being processed.
 * @returns The Task[] produced by collectTests.
 */
function collectTests(suite: Suite, tests: Task[] = []): Task[] {
  const children = suite.children;

  for (let i = 0, n = children.length; i < n; i++) {
    const entry = children[i];

    if (entry.kind === 'test') {
      tests.push(entry);
    } else {
      collectTests(entry, tests);
    }
  }

  return tests;
}

/**
 * Computes skip, todo, only, and name-pattern behavior once for all tests.
 * @param cases Test tasks being classified.
 * @param pattern Pattern used to match the input.
 * @returns The value returned by this function ((task: Task) => TestResult["status"]).
 */
function createTestStatusResolver(cases: Task[], pattern?: string) {
  const lineages = new Map<Task, Entry[]>();
  let hasOnly = false;

  for (let i = 0, n = cases.length; i < n; i++) {
    const task = cases[i];
    const chain = lineage(task);

    if (task.parent?.name) {
      lineages.set(task, chain);
    }

    for (let j = 0, length = chain.length; j < length; j++) {
      if (chain[j].mode === 'only') {
        hasOnly = true;
      }
    }
  }

  const nameFilter = pattern === undefined ? undefined : new RegExp(pattern);

  const resolveStatus = (task: Task): TestResult['status'] => {
    const chain = task.parent?.name ? lineages.get(task)! : [task];
    let hasTodo = false;
    let hasSkip = false;
    let taskHasOnly = false;

    for (let i = 0, n = chain.length; i < n; i++) {
      const mode = chain[i].mode;

      if (mode === 'todo') {
        hasTodo = true;
      } else if (mode === 'skip') {
        hasSkip = true;
      } else if (mode === 'only') {
        taskHasOnly = true;
      }
    }

    if (hasTodo) {
      return 'todo';
    }
    if (hasSkip) {
      return 'skipped';
    }
    if (hasOnly && !taskHasOnly) {
      return 'skipped';
    }
    if (nameFilter && !nameFilter.test(fullName(task))) {
      return 'skipped';
    }

    return 'passed';
  };

  return { lineages, resolveStatus };
}

/**
 * Runs a suite tree and records each test and afterAll failure.
 * @param suite Suite whose tests, hooks, or metadata are being processed.
 * @param ancestors Ancestor suites surrounding the entry.
 * @param inheritedErrors Errors inherited from containing suite setup.
 * @param active Suites that remain active for runnable tests.
 * @param disposition Function that resolves a test task status.
 * @param results Test or mock results to process.
 * @param options Settings that control this operation.
 * @returns The Promise<void> produced by runSuite.
 */
async function runSuite(
  suite: Suite,
  ancestors: Suite[],
  inheritedErrors: unknown[],
  active: Set<Suite>,
  disposition: (task: Task) => TestResult['status'],
  results: TestResult[],
  options: RunOptions,
): Promise<void> {
  const activeSuite = active.has(suite);
  const blocked = [...inheritedErrors];

  if (activeSuite && !blocked.length) {
    await runHooks(suite, 'beforeAll', blocked, options.hookTimeout);
  }

  const chain = [...ancestors, suite];
  const children = suite.children;

  for (let i = 0, n = children.length; i < n; i++) {
    const entry = children[i];

    if (entry.kind === 'suite') {
      await runSuite(entry, chain, blocked, active, disposition, results, options);
      continue;
    }

    const status = disposition(entry);

    if (status !== 'passed') {
      results.push({ name: fullName(entry), status });
      continue;
    }

    results.push(await runTestWithRetries(entry, chain, blocked, options));
  }

  if (activeSuite) {
    const errors: unknown[] = [];

    await runHooks(suite, 'afterAll', errors, options.hookTimeout);

    if (errors.length) {
      results.push({
        name: `${fullName(suite) || 'file'} afterAll`,
        status: 'failed',
        errors: errors.map(errorText),
      });
    }
  }
}

/**
 * Collects and executes tests registered in the current file.
 * @param options Settings that control this operation.
 * @returns The Promise<TestResult[]> produced by runCollected.
 */
export async function runCollected(options: RunOptions): Promise<TestResult[]> {
  const root = collect();

  await collectSuites(root, options.hookTimeout);

  if (options.shuffle !== undefined) {
    shuffleSuites(root, createRandom(options.shuffle));
  }

  const tests = collectTests(root);
  const { lineages, resolveStatus } = createTestStatusResolver(tests, options.name);
  const statuses = new Map(tests.map((task) => [task, resolveStatus(task)] as const));
  /**
   * disposition.
   * @param task Test task being executed or inspected.
   * @returns The value produced by this function.
   */
  const disposition = (task: Task) => statuses.get(task) ?? resolveStatus(task);
  const runnableTests = new Set(tests.filter((task) => statuses.get(task) === 'passed'));
  const activeSuites = new Set<Suite>();

  for (const task of runnableTests) {
    const chain = task.parent?.name ? lineages.get(task)! : [task];

    for (let i = 0, n = chain.length; i < n; i++) {
      const entry = chain[i];

      if (isSuite(entry)) {
        activeSuites.add(entry);
      }
    }
  }

  if (runnableTests.size) {
    activeSuites.add(root);
  }

  const results: TestResult[] = [];

  await runSuite(root, [], [], activeSuites, disposition, results, options);

  return results;
}

/**
 * Narrows lineage entries to suite nodes for hook activation.
 * @param entry Suite or test entry being processed.
 * @returns The entry is Suite produced by isSuite.
 */
function isSuite(entry: Entry): entry is Suite {
  return entry.kind === 'suite';
}
