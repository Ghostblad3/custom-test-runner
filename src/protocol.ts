import type { FetchFunctionOptions, FetchResult } from 'vite/module-runner'
import type { Environment, TestConfig } from './config.js'
import type { TestResult } from './runner.js'

export interface WorkerOptions {
  root: string
  environment: Environment
  domBundle?: string | null
  environmentOptions?: NonNullable<TestConfig['environmentOptions']>
  setup: string[]
  globals: boolean
  restoreMocks: boolean
  clearMocks: boolean
  vitestAlias: boolean
  isolate: boolean | 'vm'
  vmNative?: boolean
  update: boolean
  name?: string
  testTimeout: number
  hookTimeout: number
}

export interface FetchMessage {
  kind: 'fetch'
  sequence: number
  id: string
  importer?: string
  options?: FetchFunctionOptions
}

export interface ResolveMessage {
  kind: 'resolve'
  sequence: number
  id: string
  importer: string
}

export type Request = FetchMessage | ResolveMessage

export type Response =
  | { kind: 'response'; sequence: number; value: FetchResult | string }
  | { kind: 'response'; sequence: number; error: string }

export type WorkerCommand = { kind: 'run'; file: string } | { kind: 'close' }
export type InitMessage = { kind: 'init'; options: WorkerOptions }
export type ParentMessage = Response | WorkerCommand | InitMessage

/** Data a worker may receive at spawn time, before its options are known. */
export interface WorkerPrewarm {
  root: string
  environment: Environment
}
export type WorkerCompletion =
  | { kind: 'result'; results: TestResult[]; reusable: boolean }
  | { kind: 'closed' }
export type WorkerMessage = Request | WorkerCompletion | { kind: 'error'; error: string }
