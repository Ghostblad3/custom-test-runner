import { AsyncLocalStorage } from 'node:async_hooks'
import { format } from 'node:util'
import { expect as jestExpect } from 'expect'
import { vi } from './vi.js'
import { snapshotCheckpoint } from './snapshots.js'

type Callback = () => unknown
type TestCallback = (context: TestContext) => unknown
type Mode = 'run' | 'skip' | 'only' | 'todo'
type Hook = 'beforeAll' | 'afterAll' | 'beforeEach' | 'afterEach'
type Arguments = readonly unknown[]

interface Entry {
  name: string
  mode: Mode
  parent?: Suite
}

interface Task extends Entry {
  kind: 'test'
  body?: TestCallback
  timeout?: number
  retries: number
}

export interface TestOptions {
  timeout?: number
  retry?: number
}

interface Suite extends Entry {
  kind: 'suite'
  body?: Callback
  children: (Suite | Task)[]
  hooks: Record<Hook, { callback: Callback; timeout?: number }[]>
}

export interface TestResult {
  name: string
  status: 'passed' | 'failed' | 'skipped' | 'todo'
  errors?: string[]
}

export interface AssertionContext {
  softErrors: unknown[]
  pending: Promise<void>[]
  name: string
  finished: TestCallback[]
  acceptingCleanup: boolean
}

export interface TestContext {
  onTestFinished: (callback: TestCallback) => void
}

export const assertions = new AsyncLocalStorage<AssertionContext>()
const taskScope = new AsyncLocalStorage<Suite>()
const realSetTimeout = globalThis.setTimeout
const realClearTimeout = globalThis.clearTimeout

function suite(name: string, mode: Mode, parent?: Suite, body?: Callback): Suite {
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

function collect() {
  if (assertions.getStore()) {
    throw new Error('Tests and hooks must be registered during collection')
  }
  const scope = taskScope.getStore()
  if (!scope) throw new Error('Tests and hooks must be registered in a test file or setup file')
  return scope
}

export function withCollection<T>(callback: () => T): T {
  return taskScope.run(suite('', 'run'), callback)
}

function title(template: string, values: Arguments, index: number) {
  const first = values[0]
  let position = 0
  return template.replace(/%%|%[#$sdifjoOp]|[$][\w.]+/g, (token) => {
    if (token === '%#') return String(index)
    if (token === '%$') return String(index + 1)
    if (token === '%%') return '%'
    if (token.startsWith('$')) {
      let value = first
      for (const part of token.slice(1).split('.')) {
        value = value && typeof value === 'object' ? Reflect.get(value, part) : undefined
      }
      return String(value)
    }
    if (position === values.length) return token
    return format(token === '%p' ? '%o' : token, values[position++])
  })
}

function registerTest(mode: Mode) {
  function register(name: string, body?: TestCallback, options?: number | TestOptions): void
  function register(name: string, options: TestOptions, body: TestCallback): void
  function register(
    name: string,
    callbackOrOptions?: TestCallback | TestOptions,
    optionsOrCallback?: TestCallback | TestOptions | number,
  ) {
    const body = typeof optionsOrCallback === 'function' ? optionsOrCallback : callbackOrOptions
    const options = typeof optionsOrCallback === 'function' ? callbackOrOptions : optionsOrCallback
    if (typeof body !== 'function' && mode !== 'todo' && mode !== 'skip')
      throw new TypeError(`Missing test callback: ${name}`)
    const timeout = typeof options === 'number' ? options : typeof options === 'object' ? options.timeout : undefined
    const retries = (typeof options === 'object' ? options.retry : undefined) ?? 0
    if (!Number.isSafeInteger(retries) || retries < 0) throw new RangeError(`Invalid retry count: ${name}`)
    if (timeout !== undefined && (!Number.isFinite(timeout) || timeout < 0)) {
      throw new RangeError(`Invalid test timeout: ${name}`)
    }
    const parent = collect()
    parent.children.push({
      kind: 'test', name, mode, body: typeof body === 'function' ? body : undefined, timeout, retries, parent,
    })
  }
  return Object.assign(register, {
    for<T>(rows: readonly T[]) {
      return (name: string, body: (row: T, context: TestContext) => unknown, options?: number | TestOptions) => {
        for (const [index, row] of rows.entries()) {
          register(title(name, [row], index), (context) => body(row, context), options)
        }
      }
    },
  })
}

function registerSuite(mode: Mode) {
  return (name: string, body?: Callback) => {
    const parent = collect()
    parent.children.push(suite(name, mode, parent, mode === 'todo' ? undefined : body))
  }
}

type Row<T> = T extends Arguments ? T : [T]

function each(register: (name: string, body: Callback, timeout?: number) => void) {
  function bind(
    rows: TemplateStringsArray,
    ...values: unknown[]
  ): (name: string, body: (row: Record<string, unknown>) => unknown, timeout?: number) => void
  function bind<T>(
    rows: readonly T[],
  ): (name: string, body: (...args: Row<T>) => unknown, timeout?: number) => void
  function bind<T>(input: readonly T[] | TemplateStringsArray, ...interpolated: unknown[]) {
    let rows: readonly unknown[] = input
    if ('raw' in input) {
      const source = input.reduce(
        (table, part, index) => table + (index ? `\0${index - 1}\0` : '') + part,
        '',
      )
      const [header, ...lines] = source
        .trim()
        .split('\n')
        .filter((line) => line.trim())
      const columns = header?.split('|').map((column) => column.trim()) ?? []
      if (
        !columns.length ||
        columns.some((column) => !column || column.includes('\0')) ||
        new Set(columns).size !== columns.length
      ) {
        throw new TypeError('Expected unique column names in the .each table header')
      }
      rows = lines.map((line) => {
        const cells = line.split('|').map((cell) => cell.trim())
        if (cells.length !== columns.length)
          throw new TypeError('Mismatched column count in .each table')
        return Object.fromEntries(
          columns.map((column, index) => {
            const value = cells[index].match(/^\0(\d+)\0$/)
            if (!value)
              throw new TypeError(`Expected an interpolated value for .each column '${column}'`)
            return [column, interpolated[Number(value[1])]]
          }),
        )
      })
    }
    return (name: string, body: (...args: Row<T>) => unknown, timeout?: number) => {
      for (const [index, row] of rows.entries()) {
        const values = (Array.isArray(row) ? row : [row]) as Row<T>
        register(title(name, values, index), () => body(...values), timeout)
      }
    }
  }
  return bind
}

function modifiers<R extends (name: string, body?: Callback, timeout?: number) => void>(
  register: (mode: Mode) => R,
) {
  const create = (mode: Mode) => {
    const call = register(mode)
    return Object.assign(call, { each: each(call) })
  }
  return Object.assign(create('run'), {
    skip: create('skip'),
    skipIf: (condition: boolean) => create(condition ? 'skip' : 'run'),
    runIf: (condition: boolean) => create(condition ? 'run' : 'skip'),
    only: create('only'),
    todo: create('todo'),
  })
}

export const test = modifiers(registerTest)
export const it = test
export const describe = modifiers(registerSuite)
export const suiteApi = describe

function hook(name: Hook) {
  return (callback: Callback, timeout?: number) => collect().hooks[name].push({ callback, timeout })
}

export const beforeAll = hook('beforeAll')
export const beforeEach = hook('beforeEach')
export const afterEach = hook('afterEach')
export const afterAll = hook('afterAll')

export function onTestFinished(callback: TestCallback): void {
  const scope = assertions.getStore()
  if (!scope?.acceptingCleanup) throw new Error('onTestFinished must be registered during a test')
  scope.finished.push(callback)
}

export async function within<T>(
  callback: () => T,
  timeout: number,
  label: string,
): Promise<Awaited<T>> {
  let timer: ReturnType<typeof setTimeout> | undefined
  try {
    return await Promise.race([
      Promise.resolve().then(callback),
      new Promise<never>((_, reject) => {
        timer = realSetTimeout(
          () => reject(new Error(`${label} timed out after ${timeout} ms`)),
          timeout,
        )
      }),
    ])
  } finally {
    if (timer !== undefined) realClearTimeout(timer)
  }
}

export function errorText(error: unknown) {
  return error instanceof Error ? (error.stack ?? error.message) : format('%o', error)
}

function lineage(entry: Entry): Entry[] {
  return entry.parent?.name ? [...lineage(entry.parent), entry] : [entry]
}

function fullName(entry: Entry) {
  return lineage(entry)
    .map((node) => node.name)
    .filter(Boolean)
    .join(' > ')
}

export async function runCollected(options: {
  name?: string
  testTimeout: number
  hookTimeout: number
  restoreMocks: boolean
  clearMocks: boolean
}) {
  const results: TestResult[] = []
  const root = collect()
  async function finish(suite: Suite): Promise<void> {
    const body = suite.body
    if (body) {
      await within(() => taskScope.run(suite, body), options.hookTimeout, `Collection of ${fullName(suite)}`)
    }
    for (const entry of suite.children) if (entry.kind === 'suite') await finish(entry)
  }
  await finish(root)

  function tasks(suite: Suite): Task[] {
    return suite.children.flatMap((entry) => (entry.kind === 'test' ? [entry] : tasks(entry)))
  }
  const cases = tasks(root)
  const hasOnly = cases.some((task) => lineage(task).some((entry) => entry.mode === 'only'))
  const nameFilter = options.name === undefined ? undefined : new RegExp(options.name)
  function disposition(task: Task): TestResult['status'] {
    const chain = lineage(task)
    if (chain.some((entry) => entry.mode === 'todo')) return 'todo'
    if (chain.some((entry) => entry.mode === 'skip')) return 'skipped'
    if (hasOnly && !chain.some((entry) => entry.mode === 'only')) return 'skipped'
    if (nameFilter && !nameFilter.test(fullName(task))) return 'skipped'
    return 'passed'
  }
  const enabled = new Set(cases.filter((task) => disposition(task) === 'passed'))
  const active = new Set<Entry>([...enabled].flatMap(lineage))
  if (enabled.size) active.add(root)

  async function hooks(suite: Suite, type: Hook, errors: unknown[]) {
    for (const { callback, timeout } of suite.hooks[type]) {
      try {
        await within(callback, timeout ?? options.hookTimeout, type)
      } catch (error) {
        errors.push(error)
        if (type.startsWith('before')) break
      }
    }
  }

  async function runSuite(suite: Suite, ancestors: Suite[], inherited: unknown[]) {
    const activeSuite = active.has(suite)
    const block = [...inherited]
    if (activeSuite && !block.length) await hooks(suite, 'beforeAll', block)
    const chain = [...ancestors, suite]
    for (const entry of suite.children) {
      if (entry.kind === 'suite') {
        await runSuite(entry, chain, block)
        continue
      }
      const name = fullName(entry)
      const status = disposition(entry)
      if (status !== 'passed') {
        results.push({ name, status })
        continue
      }
      let errors = [...block]
      for (let attempt = 0; !block.length && attempt <= entry.retries; attempt++) {
        errors = []
        const rollback = attempt < entry.retries ? snapshotCheckpoint() : undefined
        const scope: AssertionContext = {
          softErrors: [],
          pending: [],
          name,
          finished: [],
          acceptingCleanup: true,
        }
        const context: TestContext = { onTestFinished }
        jestExpect.setState({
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
          for (const owner of chain) {
            entered.push(owner)
            await hooks(owner, 'beforeEach', errors)
            if (errors.length) break
          }
          const body = entry.body
          if (!errors.length && body) {
            try {
              await within(() => body(context), entry.timeout ?? options.testTimeout, name)
            } catch (error) {
              errors.push(error)
            }
          }
          for (const owner of entered.reverse()) await hooks(owner, 'afterEach', errors)
          scope.acceptingCleanup = false
          for (const callback of scope.finished.reverse()) {
            await within(() => callback(context), options.hookTimeout, 'onTestFinished').catch(
              (error) => errors.push(error),
            )
          }
          await within(() => Promise.all(scope.pending), options.testTimeout, name).catch((error) =>
            errors.push(error),
          )
          errors.push(
            ...scope.softErrors,
            ...jestExpect.extractExpectedAssertionsErrors().map((item) => item.error),
          )
          errors.push(...(jestExpect.getState().suppressedErrors ?? []))
        })
        if (!errors.length) break
        rollback?.()
      }
      results.push(
        errors.length
          ? { name, status: 'failed', errors: errors.map(errorText) }
          : { name, status },
      )
    }
    if (activeSuite) {
      const errors: unknown[] = []
      await hooks(suite, 'afterAll', errors)
      if (errors.length)
        results.push({
          name: `${fullName(suite) || 'file'} afterAll`,
          status: 'failed',
          errors: errors.map(errorText),
        })
    }
  }
  await runSuite(root, [], [])
  return results
}
