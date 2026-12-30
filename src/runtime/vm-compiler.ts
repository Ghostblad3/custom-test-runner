import { cachedDataVersionTag } from 'node:v8';
import { Script, type Context } from 'node:vm';

const maxSourceUnits = 8 * 1024 * 1024;
const scripts = new Map<string, { code: string; signature: string; script: Script }>();
let units = 0;
let version = cachedDataVersionTag();

/**
 * Compiles a transformed module in a VM context, reusing bounded cached scripts by ID.
 * @param context Assertion, VM, or runtime context used by the operation.
 * @param id Module identifier or specifier being processed.
 * @param code Source code being compiled or transformed.
 * @param signature Source signature used to validate a compiled module cache entry.
 * @returns The (...args: unknown[]) => Promise<void> produced by compileModule.
 */
export function compileModule(
  context: Context,
  id: string,
  code: string,
  signature: string,
): (...args: unknown[]) => Promise<void> {
  const tag = cachedDataVersionTag();

  if (tag !== version) {
    scripts.clear();
    units = 0;
    version = tag;
  }

  const cachedScript = scripts.get(id);

  if (cachedScript) {
    scripts.delete(id);

    if (cachedScript.signature === signature && cachedScript.code === code) {
      scripts.set(id, cachedScript);

      return cachedScript.script.runInContext(context);
    }

    units -= cachedScript.code.length;
  }

  // Match AsyncFunction's two wrapper lines so Vite's inline maps keep their offsets.
  const script = new Script(`(async function(${signature}\n) {\n"use strict";\n${code}\n})`, { filename: id });

  if (code.length <= maxSourceUnits) {
    while (scripts.size >= 512 || units + code.length > maxSourceUnits) {
      const oldest = scripts.keys().next().value!;

      units -= scripts.get(oldest)!.code.length;
      scripts.delete(oldest);
    }

    scripts.set(id, { code, signature, script });
    units += code.length;
  }

  return script.runInContext(context);
}
