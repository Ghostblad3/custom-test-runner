import type { FetchFunctionOptions, FetchResult } from 'vite/module-runner';
import type { Environment, TestConfig } from '../config.js';
import type { TestResult } from '../runner/types.js';

export interface WorkerOptions {
  root: string;
  environment: Environment;
  domBundle?: string | null;
  environmentOptions?: NonNullable<TestConfig['environmentOptions']>;
  setup: string[];
  globals: boolean;
  restoreMocks: boolean;
  clearMocks: boolean;
  vitestAlias: boolean;
  isolate: boolean;
  vmNative?: boolean;
  /** Files run inside one VM context shared by the worker (`isolate: false`, `vm: true`). */
  vm: boolean;
  update: boolean;
  name?: string;
  /** Seed for shuffling test order within each file (`sequence.shuffle`); undefined keeps declaration order. */
  shuffle?: number;
  testTimeout: number;
  hookTimeout: number;
}

export interface FetchMessage {
  kind: 'fetch';
  sequence: number;
  id: string;
  importer?: string;
  options?: FetchFunctionOptions;
}

export interface ResolveMessage {
  kind: 'resolve';
  sequence: number;
  id: string;
  importer: string;
}

export type Request = FetchMessage | ResolveMessage;

export type Response =
  | { kind: 'response'; sequence: number; value: FetchResult | string }
  | { kind: 'response'; sequence: number; error: string };

export type WorkerCommand = { kind: 'run'; file: string } | { kind: 'close' };
export type InitMessage = { kind: 'init'; options: WorkerOptions };
/**
 * Results the parent computed ahead for a module's direct imports, sent with cached: false. Keyed by absolute URL only,
 * so a worker can use one for any importer. The worker uses an entry only for a fetch that asks for uncached code.
 */
export type PrefetchMessage = {
  kind: 'prefetch';
  entries: [string, FetchResult | string][];
  /** Resolved ids for a module's import specifiers, by resolveKey(id, importer). Unresolvable ids are not sent. */
  resolutions: [string, string][];
};
export type ParentMessage = Response | WorkerCommand | InitMessage | PrefetchMessage;

/** Data a worker may receive at spawn time, before its options are known. */
export interface WorkerPrewarm {
  root: string;
  environment: Environment;
}
export type WorkerCompletion = { kind: 'result'; results: TestResult[]; reusable: boolean } | { kind: 'closed' };
export type WorkerMessage = Request | WorkerCompletion | { kind: 'error'; error: string };
