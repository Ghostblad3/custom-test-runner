import { statSync } from 'node:fs';
import { basename, dirname, extname, isAbsolute, resolve } from 'node:path';

const extensions = ['.ts', '.mts', '.cts', '.tsx', '.js', '.mjs', '.cjs', '.jsx', '.json'];
const extensionSet = new Set(extensions);

/**
 * Finds a module file or index file below a candidate manual mock base path.
 * @param base Base path used to locate candidate files.
 * @param extension File extension to try.
 * @param native Whether native module resolution should be used.
 * @returns The value returned by this function (string | undefined).
 */
function findInBase(base: string, extension: string, native: boolean) {
  const preferred = extensionSet.has(extension) && (!native || (extension !== '.tsx' && extension !== '.jsx'));

  if (preferred) {
    const path = `${base}${extension}`;

    if (statSync(path, { throwIfNoEntry: false })?.isFile()) {
      return path;
    }
  }

  for (let i = 0; i < extensions.length; i++) {
    const ext = extensions[i];

    if ((native && (ext === '.tsx' || ext === '.jsx')) || (preferred && ext === extension)) {
      continue;
    }

    const path = `${base}${ext}`;

    if (statSync(path, { throwIfNoEntry: false })?.isFile()) {
      return path;
    }
  }

  for (let i = 0; i < extensions.length; i++) {
    const ext = extensions[i];

    if (native && (ext === '.tsx' || ext === '.jsx')) {
      continue;
    }

    const path = resolve(base, `index${ext}`);

    if (statSync(path, { throwIfNoEntry: false })?.isFile()) {
      return path;
    }
  }
}

/**
 * Resolves the manual mock file corresponding to an imported module.
 * @param root Project root directory used for resolving files.
 * @param id Module identifier or specifier being processed.
 * @param actual Received value being checked.
 * @param native Whether native module resolution should be used.
 * @returns The value returned by this function (string | undefined).
 */
export function findManualMock(root: string, id: string, actual: string, native = false) {
  const bare =
    !isAbsolute(id) &&
    !id.startsWith('.') &&
    id.split('/').every((part) => part && part !== '..' && /^[\w@.-]+$/.test(part));
  const extension = extname(actual);

  if (bare) {
    const manual = findInBase(resolve(root, '__mocks__', id), extension, native);

    if (manual) {
      return manual;
    }
  }
  if (isAbsolute(actual)) {
    return findInBase(resolve(dirname(actual), '__mocks__', basename(actual, extname(actual))), extension, native);
  }
}

/** Creates a manual mock resolver that caches both found and missing paths. */
export function createManualMockFinder() {
  const cache = new Map<string, string | null>();

  return (root: string, id: string, actual: string, native = false) => {
    const key = JSON.stringify([root, id, actual, native]);
    let result = cache.get(key);

    if (result === undefined) {
      result = findManualMock(root, id, actual, native) ?? null;
      cache.set(key, result);
    }

    return result ?? undefined;
  };
}
