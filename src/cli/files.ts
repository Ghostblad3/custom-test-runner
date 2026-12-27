import { glob } from 'node:fs/promises'
import { isAbsolute, relative, resolve } from 'node:path'
import picomatch from 'picomatch'

const defaultInclude = ['**/*.{test,spec}.{js,jsx,ts,tsx,mjs,mts,cjs,cts}']
const defaultExclude = ['**/node_modules/**', '**/.git/**', '**/dist/**', '**/coverage/**']

/** Finds and sorts test paths after applying include, exclude, and positional filters. */
export async function discoverTestFiles(
  root: string,
  include: string | string[] | undefined,
  extraExclude: string | string[] | undefined,
  filters: string[],
  dir?: string,
): Promise<string[]> {
  const configuredExcludes =
    typeof extraExclude === 'string' ? [extraExclude] : extraExclude ?? []
  const exclude = picomatch([...defaultExclude, ...configuredExcludes], { dot: true })
  // `dir` (Vitest's test.dir) limits the search; include, exclude and filters match project-root paths.
  const base = dir ? resolve(root, dir) : root
  const files: string[] = []

  for await (const path of glob(include ?? defaultInclude, {
    cwd: base,
    exclude: (entry) => {
      const rel = relative(root, resolve(base, entry)).replaceAll('\\', '/')

      return exclude(`${rel}/`) || exclude(rel)
    },
  })) {
    const full = resolve(base, path)
    const normalized = relative(root, full).replaceAll('\\', '/')

    if (
      !exclude(normalized) &&
      (!filters.length ||
        filters.some((filter) => normalized.includes(filter.replaceAll('\\', '/'))))
    ) {
      files.push(full)
    }
  }

  return files.sort()
}

/** Resolves setup-file paths relative to the test root unless already absolute. */
export function resolveSetupFiles(
  root: string,
  setupFiles: string | string[] | undefined,
): string[] {
  return [setupFiles ?? []].flat().map((path) => (isAbsolute(path) ? path : resolve(root, path)))
}
