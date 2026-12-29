import { cachedDataVersionTag } from 'node:v8'
import { Script, type Context } from 'node:vm'

const maxSourceUnits = 8 * 1024 * 1024
const scripts = new Map<string, { code: string; signature: string; script: Script }>()
let units = 0
let version = cachedDataVersionTag()

export function compileModule(
  context: Context,
  id: string,
  code: string,
  signature: string,
): (...args: unknown[]) => Promise<void> {
  const tag = cachedDataVersionTag()

  if (tag !== version) {
    scripts.clear()
    units = 0
    version = tag
  }

  const cached = scripts.get(id)

  if (cached) {
    scripts.delete(id)

    if (cached.signature === signature && cached.code === code) {
      scripts.set(id, cached)

      return cached.script.runInContext(context)
    }

    units -= cached.code.length
  }

  // Match AsyncFunction's two wrapper lines so Vite's inline maps keep their offsets.
  const script = new Script(`(async function(${signature}\n) {\n"use strict";\n${code}\n})`, { filename: id })

  if (code.length <= maxSourceUnits) {
    while (scripts.size >= 512 || units + code.length > maxSourceUnits) {
      const oldest = scripts.keys().next().value!

      units -= scripts.get(oldest)!.code.length
      scripts.delete(oldest)
    }

    scripts.set(id, { code, signature, script })
    units += code.length
  }

  return script.runInContext(context)
}
