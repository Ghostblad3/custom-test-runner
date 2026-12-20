import { stat } from 'node:fs/promises'
import { resolve } from 'node:path'
import type { Environment, UserConfig } from '../config.js'
import { loadConfigFromFile } from 'vite'

const configNames = ['custom-test-runner.config', 'vite.config']
const extensions = ['ts', 'mts', 'cts', 'js', 'mjs', 'cjs']

/** Checks a candidate config path without hiding filesystem errors other than ENOENT. */
async function exists(path: string): Promise<boolean> {
  try {
    return (await stat(path)).isFile()
  } catch (error) {
    if (error instanceof Error && 'code' in error && error.code === 'ENOENT') return false

    throw error
  }
}

/** Loads an explicit config or searches the supported project config names. */
export async function loadConfig(root: string, explicit?: string): Promise<UserConfig> {
  if (explicit) {
    const config = await loadConfigFromFile(
      { command: 'serve', mode: 'test' },
      resolve(root, explicit),
      root,
    )

    if (!config) throw new Error(`Could not load config: ${explicit}`)

    return config.config
  }

  for (let i = 0, n = configNames.length; i < n; i++) {
    const name = configNames[i]

    for (let j = 0, m = extensions.length; j < m; j++) {
      const extension = extensions[j]
      const path = resolve(root, `${name}.${extension}`)

      if (await exists(path)) return loadConfig(root, path)
    }
  }

  return {}
}

/** Narrows runtime environment settings to the environments implemented by the runner. */
export function isEnvironment(value: unknown): value is Environment {
  return value === 'node' || value === 'jsdom' || value === 'happy-dom'
}

/** Parses a positive integer CLI/config value and applies its fallback when absent. */
export function positiveInt(value: unknown, name: string, fallback: number): number {
  if (value === undefined) return fallback

  const parsed = Number(value)

  if (!Number.isSafeInteger(parsed) || parsed < 1)
    throw new Error(`${name} must be a positive integer`)

  return parsed
}

/** Produces readable errors for CLI and worker failures. */
export function errorText(error: unknown): string {
  return error instanceof Error ? (error.stack ?? error.message) : String(error)
}
