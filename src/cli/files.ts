import { glob } from 'node:fs/promises';
import { isAbsolute, relative, resolve } from 'node:path';
import picomatch from 'picomatch';

const defaultInclude = ['**/*.{test,spec}.{js,jsx,ts,tsx,mjs,mts,cjs,cts}'];
const defaultExclude = ['**/node_modules/**', '**/.git/**', '**/dist/**', '**/coverage/**'];

/**
 * Finds and sorts test paths after applying include, exclude, and positional filters.
 * @param root Project root directory used for resolving files.
 * @param include Patterns for selecting files.
 * @param extraExclude Additional file patterns to exclude.
 * @param filters Positional file or test filters.
 * @param dir Directory to search.
 * @returns The Promise<string[]> produced by discoverTestFiles.
 */
export async function discoverTestFiles(
  root: string,
  include: string | string[] | undefined,
  extraExclude: string | string[] | undefined,
  filters: string[],
  dir?: string,
): Promise<string[]> {
  const configuredExcludes = typeof extraExclude === 'string' ? [extraExclude] : (extraExclude ?? []);
  const exclude = picomatch([...defaultExclude, ...configuredExcludes], { dot: true });
  // `dir` (Vitest's test.dir) limits the search; include, exclude and filters match project-root paths.
  const base = dir ? resolve(root, dir) : root;
  const files: string[] = [];

  for await (const path of glob(include ?? defaultInclude, {
    cwd: base,
    /**
     * exclude.
     * @param entry Suite or test entry being processed.
     * @returns Returns a value of type boolean.
     */
    exclude: (entry) => {
      const rel = relative(root, resolve(base, entry)).replaceAll('\\', '/');

      return exclude(`${rel}/`) || exclude(rel);
    },
  })) {
    const full = resolve(base, path);
    const normalized = relative(root, full).replaceAll('\\', '/');

    if (
      !exclude(normalized) &&
      (!filters.length || filters.some((filter) => normalized.includes(filter.replaceAll('\\', '/'))))
    ) {
      files.push(full);
    }
  }

  return files.sort();
}

/**
 * Resolves setup-file paths relative to the test root unless already absolute.
 * @param root Project root directory used for resolving files.
 * @param setupFiles Setup file path or paths to resolve.
 * @returns The string[] produced by resolveSetupFiles.
 */
export function resolveSetupFiles(root: string, setupFiles: string | string[] | undefined): string[] {
  if (setupFiles === undefined) return [];

  const paths = typeof setupFiles === 'string' ? [setupFiles] : setupFiles;
  const resolved: string[] = [];

  for (let i = 0, n = paths.length; i < n; i++) {
    const path = paths[i];

    resolved.push(isAbsolute(path) ? path : resolve(root, path));
  }

  return resolved;
}
