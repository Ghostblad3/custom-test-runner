import { taskScope } from './context.js'
import { collect } from './collection.js'
import { fullName, lineage } from './names.js'
import type { Entry, Suite, Task, TestResult } from './types.js'
import { errorText, within } from './utils.js'
import { runHooks, runTestWithRetries } from './test-execution.js'
import type { RunOptions } from './run-options.js'
import { createRandom, shuffleInPlace } from './shuffle.js'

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
function collectTests(suite: Suite): Task[] {
  return suite.children.flatMap((entry) => (entry.kind === 'test' ? [entry] : collectTests(entry)))
}

/** Computes skip, todo, only, and name-pattern behavior once for all tests. */
function createTestStatusResolver(cases: Task[], pattern?: string) {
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

    results.push(await runTestWithRetries(entry, chain, blocked, options))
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

  const tests = collectTests(root)
  const resolveStatus = createTestStatusResolver(tests, options.name)
  const statuses = new Map(tests.map((task) => [task, resolveStatus(task)] as const))
  const disposition = (task: Task) => statuses.get(task) ?? resolveStatus(task)
  const runnableTests = new Set(tests.filter((task) => statuses.get(task) === 'passed'))
  const activeSuites = new Set<Suite>([...runnableTests].flatMap((task) => lineage(task).filter(isSuite)))

  if (runnableTests.size) activeSuites.add(root)

  const results: TestResult[] = []

  await runSuite(root, [], [], activeSuites, disposition, results, options)

  return results
}

/** Narrows lineage entries to suite nodes for hook activation. */
function isSuite(entry: Entry): entry is Suite {
  return entry.kind === 'suite'
}
