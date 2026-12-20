import { glob } from 'node:fs/promises'
import { isAbsolute, resolve } from 'node:path'
import picomatch from 'picomatch'

const defaultInclude = ['**/*.{test,spec}.{js,jsx,ts,tsx,mjs,mts,cjs,cts}']
const defaultExclude = ['**/node_modules/**', '**/.git/**', '**/dist/**', '**/coverage/**']

/** Finds and sorts test paths after applying include, exclude, and positional filters. */
export async function discoverTestFiles(
  root: string,
  include: string | string[] | undefined,
  extraExclude: string | string[] | undefined,
  filters: string[],
): Promise<string[]> {
  const configuredExcludes =
    typeof extraExclude === 'string' ? [extraExclude] : extraExclude ?? []
  const exclude = picomatch([...defaultExclude, ...configuredExcludes], { dot: true })
  const files: string[] = []

  for await (const path of glob(include ?? defaultInclude, {
    cwd: root,
    exclude: (entry) =>
      exclude(`${entry.replaceAll('\\', '/')}/`) || exclude(entry.replaceAll('\\', '/')),
  })) {
    const normalized = path.replaceAll('\\', '/')

    if (
      !exclude(normalized) &&
      (!filters.length ||
        filters.some((filter) => normalized.includes(filter.replaceAll('\\', '/'))))
    ) {
      files.push(resolve(root, path))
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
