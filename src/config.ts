import type { ConfigEnv, UserConfig as ViteConfig } from 'vite';

export type Environment = 'node' | 'jsdom' | 'happy-dom';

/** Controls optional ordering behavior for test files and collected tests. */
export interface SequenceOptions {
  /** Shuffles execution order when enabled. */
  shuffle?: boolean;
  /** Seed for repeatable shuffling; used when `shuffle` is enabled. */
  seed?: number;
}

/** Options for discovering and running test files. */
export interface TestConfig {
  /** Directory to search for test files, relative to the project root. */
  dir?: string;
  /** Glob patterns that select test files. */
  include?: string[];
  /** Glob patterns excluded from test file discovery. */
  exclude?: string[];
  /** Default runtime environment used by test files. */
  environment?: Environment;
  /** Per-environment options forwarded to the selected DOM environment. */
  environmentOptions?: Partial<Record<Exclude<Environment, 'node'>, Record<string, unknown>>>;
  /** Setup modules imported before each test file. */
  setupFiles?: string | string[];
  /** Installs test APIs such as `describe`, `it`, and `expect` as globals. */
  globals?: boolean;
  /** Restores spies to their original descriptors after each test. */
  restoreMocks?: boolean;
  /** Clears mock call history after each test. */
  clearMocks?: boolean;
  /** Enables the `vitest` compatibility alias. */
  vitestAlias?: boolean;
  /** Environment variables assigned for test workers. */
  env?: Record<string, string>;
  /** Creates a fresh worker context for each test file. */
  isolate?: boolean;
  /** With `isolate: false`, balance workers using the per-file durations saved by the previous run (default: on). */
  historySchedule?: boolean;
  /** With `isolate: false`, an idle worker takes files from the longest remaining per-worker list (opt-in). */
  vmNative?: boolean;
  /** Randomize file and test order, like Vitest's `sequence` options. */
  sequence?: SequenceOptions;
  /** With `isolate: false`, run every file of a worker in one shared VM context instead of the worker's own globals. */
  vm?: boolean;
  /** Maximum number of concurrent workers. */
  maxWorkers?: number;
  /** Default timeout in milliseconds for each test. */
  testTimeout?: number;
  /** Default timeout in milliseconds for each hook. */
  hookTimeout?: number;
  /** Vite server dependency options used while transforming tests. */
  server?: { deps?: { inline?: string[] } };
}

/** Vite configuration with the runner's test options attached. */
export interface UserConfig extends ViteConfig {
  /** Test runner settings. */
  test?: TestConfig;
}

type ConfigExport = UserConfig | Promise<UserConfig> | ((env: ConfigEnv) => UserConfig | Promise<UserConfig>);

/**
 * Preserves the inferred type of a runner configuration object or factory.
 * @param config Runner configuration, promise, or environment-dependent factory.
 * @returns The same configuration value with its inferred type preserved.
 */
export function defineConfig<T extends ConfigExport>(config: T): T {
  return config;
}
