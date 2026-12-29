import { createHash } from 'node:crypto'
import { existsSync, statSync } from 'node:fs'
import { mkdir, rename, rm } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'

export type BundledEnvironment = 'jsdom' | 'happy-dom'

function resolveEnvironmentEntry(root: string, environment: BundledEnvironment): string | undefined {
  try {
    return createRequire(resolve(root, 'package.json')).resolve(environment)
  } catch {
    return undefined
  }
}

/** Cache location, keyed by the DOM library installation and its entry file's modification time. */
function getBundleCachePath(entry: string, environment: BundledEnvironment): string {
  const key = createHash('sha1')
    .update(entry)
    .update(String(statSync(entry).mtimeMs))
    .digest('hex')
    .slice(0, 16)

  return join(tmpdir(), 'custom-test-runner', `${environment}-${key}.cjs`)
}

/** Returns the path of an already built bundle of the DOM library, if any. */
export function findDomBundle(root: string, environment: BundledEnvironment = 'jsdom'): string | undefined {
  try {
    const entry = resolveEnvironmentEntry(root, environment)
    const file = entry && getBundleCachePath(entry, environment)

    return file && existsSync(file) ? file : undefined
  } catch {
    return undefined
  }
}

/**
 * Bundles the DOM library's many files into one so each worker avoids hundreds of file lookups.
 * Failures are ignored: workers then load jsdom normally.
 */
export async function buildDomBundle(root: string, environment: BundledEnvironment = 'jsdom'): Promise<void> {
  try {
    const entry = resolveEnvironmentEntry(root, environment)

    if (!entry) return

    const file = getBundleCachePath(entry, environment)

    if (existsSync(file)) return

    const { build } = await import('rolldown')
    const temp = `${file}.${process.pid}.tmp`

    await mkdir(dirname(file), { recursive: true })
    await build({
      input: entry,
      platform: 'node',
      logLevel: 'silent',
      external: ['canvas'],
      plugins:
        environment === 'jsdom'
          ? [
              {
                name: 'jsdom-paths',
                // jsdom reads assets relative to its own files, which the bundle no longer sits next to.
                transform(code, id) {
                  if (!id.includes('/jsdom/') || !/__dirname|require\.resolve\(/.test(code)) return

                  const dir = JSON.stringify(dirname(id))

                  return code
                    .replaceAll('__dirname', dir)
                    .replace(/require\.resolve\((["'])(\.[^"']*)\1\)/g, (_, _quote, path) =>
                      JSON.stringify(resolve(dirname(id), path)),
                    )
                },
              },
            ]
          : [],
      // jsdom is sloppy-mode CommonJS and relies on silently ignored assignments, so its bundle must not be strict.
      output: { file: temp, format: 'cjs', strict: environment === 'jsdom' ? false : 'auto' },
    })
    await rename(temp, file).catch(() => rm(temp, { force: true }))
  } catch {}
}
