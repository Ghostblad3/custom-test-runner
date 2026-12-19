import { statSync } from 'node:fs'
import { basename, dirname, extname, isAbsolute, resolve } from 'node:path'

const extensions = ['.ts', '.mts', '.cts', '.tsx', '.js', '.mjs', '.cjs', '.jsx', '.json']

export function findManualMock(root: string, id: string, actual: string, native = false) {
  const suffixes = native
    ? extensions.filter((ext) => ext !== '.tsx' && ext !== '.jsx')
    : extensions
  const bare =
    !isAbsolute(id) &&
    !id.startsWith('.') &&
    id.split('/').every((part) => part && part !== '..' && /^[\w@.-]+$/.test(part))
  const bases: string[] = []
  if (bare) bases.push(resolve(root, '__mocks__', id))
  if (isAbsolute(actual)) {
    bases.push(resolve(dirname(actual), '__mocks__', basename(actual, extname(actual))))
  }
  const extension = extname(actual)
  const preferred = suffixes.includes(extension)
    ? [extension, ...suffixes.filter((ext) => ext !== extension)]
    : suffixes
  for (const base of bases) {
    const candidates = [
      ...preferred.map((ext) => `${base}${ext}`),
      ...suffixes.map((ext) => resolve(base, `index${ext}`)),
    ]
    for (const path of candidates) {
      if (statSync(path, { throwIfNoEntry: false })?.isFile()) return path
    }
  }
}
