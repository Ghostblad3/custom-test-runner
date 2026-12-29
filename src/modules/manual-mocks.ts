import { statSync } from 'node:fs'
import { basename, dirname, extname, isAbsolute, resolve } from 'node:path'

const extensions = ['.ts', '.mts', '.cts', '.tsx', '.js', '.mjs', '.cjs', '.jsx', '.json']
const extensionSet = new Set(extensions)

function findInBase(base: string, extension: string, native: boolean) {
  const preferred = extensionSet.has(extension) &&
    (!native || (extension !== '.tsx' && extension !== '.jsx'))

  if (preferred) {
    const path = `${base}${extension}`

    if (statSync(path, { throwIfNoEntry: false })?.isFile()) return path
  }

  for (let i = 0; i < extensions.length; i++) {
    const ext = extensions[i]

    if ((native && (ext === '.tsx' || ext === '.jsx')) || (preferred && ext === extension))
      continue

    const path = `${base}${ext}`

    if (statSync(path, { throwIfNoEntry: false })?.isFile()) return path
  }

  for (let i = 0; i < extensions.length; i++) {
    const ext = extensions[i]

    if (native && (ext === '.tsx' || ext === '.jsx')) continue

    const path = resolve(base, `index${ext}`)

    if (statSync(path, { throwIfNoEntry: false })?.isFile()) return path
  }
}

export function findManualMock(root: string, id: string, actual: string, native = false) {
  const bare =
    !isAbsolute(id) &&
    !id.startsWith('.') &&
    id.split('/').every((part) => part && part !== '..' && /^[\w@.-]+$/.test(part))
  const extension = extname(actual)

  if (bare) {
    const manual = findInBase(resolve(root, '__mocks__', id), extension, native)

    if (manual) return manual
  }
  if (isAbsolute(actual)) {
    return findInBase(
      resolve(dirname(actual), '__mocks__', basename(actual, extname(actual))),
      extension,
      native,
    )
  }
}

export function createManualMockFinder() {
  const cache = new Map<string, string | null>()

  return (root: string, id: string, actual: string, native = false) => {
    const key = JSON.stringify([root, id, actual, native])
    let result = cache.get(key)

    if (result === undefined) {
      result = findManualMock(root, id, actual, native) ?? null
      cache.set(key, result)
    }

    return result ?? undefined
  }
}
