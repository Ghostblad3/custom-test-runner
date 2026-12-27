import type { ConfigEnv, UserConfig as ViteConfig } from 'vite'

export type Environment = 'node' | 'jsdom' | 'happy-dom'

export interface TestConfig {
  dir?: string
  include?: string[]
  exclude?: string[]
  environment?: Environment
  environmentOptions?: Partial<Record<Exclude<Environment, 'node'>, Record<string, unknown>>>
  setupFiles?: string | string[]
  globals?: boolean
  restoreMocks?: boolean
  clearMocks?: boolean
  vitestAlias?: boolean
  env?: Record<string, string>
  isolate?: boolean
  /** With `isolate: false`, balance workers using the per-file durations saved by the previous run (default: on). */
  historySchedule?: boolean
  /** With `isolate: false`, an idle worker takes files from the longest remaining per-worker list (opt-in). */
  stealWork?: boolean
  vmNative?: boolean
  /** Randomize file and test order, like Vitest's `sequence` options. */
  sequence?: { shuffle?: boolean; seed?: number }
  /** With `isolate: false`, run every file of a worker in one shared VM context instead of the worker's own globals. */
  vm?: boolean
  maxWorkers?: number
  testTimeout?: number
  hookTimeout?: number
  server?: { deps?: { inline?: string[] } }
}

export interface UserConfig extends ViteConfig {
  test?: TestConfig
}

type ConfigExport =
  | UserConfig
  | Promise<UserConfig>
  | ((env: ConfigEnv) => UserConfig | Promise<UserConfig>)

export function defineConfig<T extends ConfigExport>(config: T): T {
  return config
}
