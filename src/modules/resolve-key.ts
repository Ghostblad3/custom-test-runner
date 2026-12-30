/**
 * Cache key for a module resolution. A bare package name imported from project source resolves the same way from any
 * project file, so those imports share one entry. Absolute ids (`/src/...`, `file:`, drive paths) resolve from the
 * project root whatever the importer, so they share one entry too, as the fetch memo in worker.ts already assumes.
 * Relative, virtual and `node:` ids keep the importer, and so does any import from inside node_modules (nested package
 * versions can differ).
 * @param id Module specifier being resolved.
 * @param importer Importing module path, when available.
 * @returns Cache key that groups requests with equivalent resolution results.
 */
export function resolveKey(id: string, importer: string | undefined): string {
  const from = importer ?? '';

  if (id.startsWith('/') || id.startsWith('file:') || /^[a-zA-Z]:[\\/]/.test(id)) {
    return `\0abs\0${id}`;
  }

  const bare = !/^[./\\\0]|[:\0]/.test(id);

  return bare && !from.includes('/node_modules/') && !from.includes('\\node_modules\\')
    ? `\0bare\0${id}`
    : `${from}\0${id}`;
}
