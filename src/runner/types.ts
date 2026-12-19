export type Callback = () => unknown
export type TestCallback = (context: TestContext) => unknown
export type Mode = 'run' | 'skip' | 'only' | 'todo'
export type Hook = 'beforeAll' | 'afterAll' | 'beforeEach' | 'afterEach'
export type Arguments = readonly unknown[]

export interface Entry {
  name: string
  mode: Mode
  kind?: 'suite' | 'test'
  parent?: Suite
}

export interface Task extends Entry {
  kind: 'test'
  body?: TestCallback
  timeout?: number
  retries: number
}

export interface TestOptions {
  timeout?: number
  retry?: number
}

export interface Suite extends Entry {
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
