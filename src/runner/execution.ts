import { assertionApi, assertionErrors } from '../assertion/runtime.js'
import { vi } from '../vi.js'
import { snapshotCheckpoint } from '../snapshots.js'
import { assertions, taskScope } from './context.js'
import { collect } from './collection.js'
import { fullName, lineage } from './names.js'
import type { AssertionContext, Entry, Hook, Suite, Task, TestContext, TestResult } from './types.js'
import { errorText, within } from './utils.js'
import { onTestFinished } from './suite-api.js'
import { createRandom, shuffleInPlace } from '../shuffle.js'

const realSetImmediate = globalThis.setImmediate

interface RunOptions {
  name?: string
  testTimeout: number
  hookTimeout: number
  restoreMocks: boolean
  clearMocks: boolean
  shuffle?: number
}

/** Evaluates deferred suite callbacks so async suite registration is complete. */
async function collectSuites(suite: Suite, hookTimeout: number): Promise<void> {
  const body = suite.body

  if (body) {
    await within(
      () => taskScope.run(suite, body),
      hookTimeout,
      `Collection of ${fullName(suite)}`,
    )
  }

  const children = suite.children

  for (let i = 0, n = children.length; i < n; i++) {
    const entry = children[i]

    if (entry.kind === 'suite') await collectSuites(entry, hookTimeout)
  }
}

/** Shuffles the children of every suite (not the hooks) with one seeded generator, so a seed replays the same order. */
function shuffleSuites(suite: Suite, random: () => number): void {
  shuffleInPlace(suite.children, random)

  for (const entry of suite.children) if (entry.kind === 'suite') shuffleSuites(entry, random)
}

/** Flattens nested suite trees while retaining each test's parent chain. */
function collectTasks(suite: Suite): Task[] {
  return suite.children.flatMap((entry) => (entry.kind === 'test' ? [entry] : collectTasks(entry)))
}

/** Computes skip, todo, only, and name-pattern behavior once for all tests. */
function createDisposition(cases: Task[], pattern?: string) {
  const hasOnly = cases.some((task) => lineage(task).some((entry) => entry.mode === 'only'))
  const nameFilter = pattern === undefined ? undefined : new RegExp(pattern)

  return (task: Task): TestResult['status'] => {
    const chain = lineage(task)

    if (chain.some((entry) => entry.mode === 'todo')) return 'todo'
    if (chain.some((entry) => entry.mode === 'skip')) return 'skipped'
    if (hasOnly && !chain.some((entry) => entry.mode === 'only')) return 'skipped'
    if (nameFilter && !nameFilter.test(fullName(task))) return 'skipped'

    return 'passed'
  }
}

/** Executes hooks in registration order, stopping after the first setup failure. */
async function runHooks(
  suite: Suite,
  type: Hook,
  errors: unknown[],
  hookTimeout: number,
): Promise<void> {
  const hooks = suite.hooks[type]

  for (let i = 0, n = hooks.length; i < n; i++) {
    const { callback, timeout } = hooks[i]

    try {
      await within(callback, timeout ?? hookTimeout, type)
    } catch (error) {
      errors.push(error)

      if (type.startsWith('before')) break
    }
  }
}

/** Runs one test through its retries, lifecycle hooks, cleanup callbacks, and assertions. */
async function runTest(
  task: Task,
  chain: Suite[],
  inheritedErrors: unknown[],
  options: RunOptions,
): Promise<TestResult> {
  const name = fullName(task)
  let errors = [...inheritedErrors]

  for (let attempt = 0; !inheritedErrors.length && attempt <= task.retries; attempt++) {
    errors = []

    // Retry attempts roll back snapshots written by an attempt that did not pass.
    const rollback = attempt < task.retries ? snapshotCheckpoint() : undefined
    const scope: AssertionContext = {
      softErrors: [],
      pending: [],
      name,
      finished: [],
      acceptingCleanup: true,
    }
    const context: TestContext = { onTestFinished }

    assertionApi.setState({
      assertionCalls: 0,
      numPassingAsserts: 0,
      expectedAssertionsNumber: null,
      isExpectingAssertions: false,
      suppressedErrors: [],
      currentTestName: name,
    })

    await assertions.run(scope, async () => {
      if (options.clearMocks) vi.clearAllMocks()
      if (options.restoreMocks) vi.restoreAllMocks()

      const entered: Suite[] = []

      for (let index = 0, length = chain.length; index < length; index++) {
        const owner = chain[index]

        entered.push(owner)

        if (owner.hooks.beforeEach.length)
          await runHooks(owner, 'beforeEach', errors, options.hookTimeout)

        if (errors.length) break
      }

      if (!errors.length && task.body) {
        try {
          await within(() => task.body?.(context), task.timeout ?? options.testTimeout, name)
        } catch (error) {
          errors.push(error)
        }
      }

      for (let i = entered.length - 1; i >= 0; i--) {
        const owner = entered[i]

        if (owner.hooks.afterEach.length)
          await runHooks(owner, 'afterEach', errors, options.hookTimeout)
      }

      scope.acceptingCleanup = false

      for (let i = scope.finished.length - 1; i >= 0; i--) {
        const callback = scope.finished[i]

        await within(() => callback(context), options.hookTimeout, 'onTestFinished').catch((error) =>
          errors.push(error),
        )
      }

      if (scope.pending.length) {
        await within(() => Promise.all(scope.pending), options.testTimeout, name).catch((error) =>
          errors.push(error),
        )
      }

      errors.push(...scope.softErrors, ...assertionErrors())
      // Let async work this test started (for example a save chain that outlives its assertions) settle
      // before the next test begins, as Vitest's inter-test scheduling allows.
      await new Promise<void>((resolve) => realSetImmediate(resolve))
    })

    if (!errors.length) break

    rollback?.()
  }

  return errors.length
    ? { name, status: 'failed', errors: errors.map(errorText) }
    : { name, status: 'passed' }
}

/** Runs a suite tree and records each test and afterAll failure. */
async function runSuite(
  suite: Suite,
  ancestors: Suite[],
  inheritedErrors: unknown[],
  active: Set<Suite>,
  disposition: (task: Task) => TestResult['status'],
  results: TestResult[],
  options: RunOptions,
): Promise<void> {
  const activeSuite = active.has(suite)
  const blocked = [...inheritedErrors]

  if (activeSuite && !blocked.length) {
    await runHooks(suite, 'beforeAll', blocked, options.hookTimeout)
  }

  const chain = [...ancestors, suite]
  const children = suite.children

  for (let i = 0, n = children.length; i < n; i++) {
    const entry = children[i]

    if (entry.kind === 'suite') {
      await runSuite(entry, chain, blocked, active, disposition, results, options)
      continue
    }

    const status = disposition(entry)

    if (status !== 'passed') {
      results.push({ name: fullName(entry), status })
      continue
    }

    results.push(await runTest(entry, chain, blocked, options))
  }

  if (activeSuite) {
    const errors: unknown[] = []

    await runHooks(suite, 'afterAll', errors, options.hookTimeout)

    if (errors.length) {
      results.push({
        name: `${fullName(suite) || 'file'} afterAll`,
        status: 'failed',
        errors: errors.map(errorText),
      })
    }
  }
}

/** Collects and executes tests registered in the current file. */
export async function runCollected(options: RunOptions): Promise<TestResult[]> {
  const root = collect()

  await collectSuites(root, options.hookTimeout)

  if (options.shuffle !== undefined) shuffleSuites(root, createRandom(options.shuffle))

  const cases = collectTasks(root)
  const evaluate = createDisposition(cases, options.name)
  const statuses = new Map(cases.map((task) => [task, evaluate(task)] as const))
  const disposition = (task: Task) => statuses.get(task) ?? evaluate(task)
  const enabled = new Set(cases.filter((task) => statuses.get(task) === 'passed'))
  const active = new Set<Suite>([...enabled].flatMap((task) => lineage(task).filter(isSuite)))

  if (enabled.size) active.add(root)

  const results: TestResult[] = []

  await runSuite(root, [], [], active, disposition, results, options)

  return results
}

/** Narrows lineage entries to suite nodes for hook activation. */
function isSuite(entry: Entry): entry is Suite {
  return entry.kind === 'suite'
}
