import { AsyncLocalStorage } from 'node:async_hooks';
import { readFileSync } from 'node:fs';
import { findPackageJSON } from 'node:module';
import { basename } from 'node:path';
import { pathToFileURL } from 'node:url';
import { Script, type Module } from 'node:vm';
import type { WorkerOptions } from './protocol.js';

// Cache compilation artifacts, never evaluated user exports.
const compiledScripts = new Map<string, Script>();
export const dynamicImportScope = new AsyncLocalStorage<(id: string, parent: string) => Promise<Module>>();

/**
 * Compiles a CommonJS wrapper and caches reusable file-backed scripts.
 * @param filename Source file path associated with the operation.
 * @param domBundle Optional bundle used by the DOM runtime.
 * @param code Source code being compiled or transformed.
 * @returns The value returned by this function (Script).
 */
export function compileCommonJsScript(filename: string, domBundle: WorkerOptions['domBundle'], code?: string) {
  let script = code === undefined ? compiledScripts.get(filename) : undefined;

  if (!script) {
    const source = (code ?? readFileSync(filename, 'utf8')).replace(/^#![^\n]*/, '');
    const url = pathToFileURL(filename).href;

    script = new Script(`(function(exports, require, module, __filename, __dirname) {${source}\n})`, {
      filename,
      /**
       * import module dynamically.
       * @param id Module identifier or specifier being processed.
       * @returns The value returned by this function (Promise<Module>).
       */
      importModuleDynamically(id) {
        const load = dynamicImportScope.getStore();

        if (!load) {
          throw new Error(`Import outside an active test file: ${id}`);
        }

        return load(id, url);
      },
    });

    if (code === undefined && (filename === domBundle || url.includes('/node_modules/'))) {
      compiledScripts.set(filename, script);
    }
  }

  return script;
}

/**
 * Determines whether a JavaScript file is ESM from its extension or nearest package metadata.
 * @param filename Source file path associated with the operation.
 * @param url Module URL used for lookup or evaluation.
 * @returns The boolean produced by isEsmFile.
 */
export function isEsmFile(filename: string, url: string): boolean {
  if (filename.endsWith('.mjs')) {
    return true;
  }
  if (!filename.endsWith('.js')) {
    return false;
  }

  // With no package.json above the file, findPackageJSON returns the file itself, which is not JSON.
  const manifest = findPackageJSON(url);

  return (
    !!manifest && basename(manifest) === 'package.json' && JSON.parse(readFileSync(manifest, 'utf8')).type === 'module'
  );
}
