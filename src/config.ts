import type { ConfigEnv, UserConfig as ViteConfig } from 'vite'

export type Environment = 'node' | 'jsdom' | 'happy-dom'

export interface TestConfig {
  include?: string[]
  exclude?: string[]
  environment?: Environment
  environmentOptions?: Partial<Record<Exclude<Environment, 'node'>, Record<string, unknown>>>
  setupFiles?: string | string[]
  globals?: boolean
  restoreMocks?: boolean
  clearMocks?: boolean
  vitestAlias?: boolean
  isolate?: boolean | 'vm'
  vmNative?: boolean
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
