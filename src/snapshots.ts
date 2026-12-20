import { readFileSync } from 'node:fs'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { basename, dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { format, plugins, type Plugin } from '@vitest/pretty-format'
import { parse as parseSnapshot, type Expression, type Pattern, type PrivateIdentifier } from 'acorn'
import { assertions } from './runner.js'
import type { MatcherContext } from './assertion/runtime.js'
import { updateInline, type InlineEdit } from './snapshots/inline.js'

interface SnapshotState {
  file: string
  path: string
  update: boolean
  vitestAlias: boolean
  legacy: boolean
  dirty: boolean
  values: Map<string, string>
  original: string
  counters: Map<string, number>
  inline: InlineEdit[]
  files: Map<string, string>
}

let state: SnapshotState | undefined
const serializers: Plugin[] = []

function missing(error: unknown) {
  return typeof error === 'object' && error !== null && 'code' in error && error.code === 'ENOENT'
}

function legacySnapshots(source: string, path: string): Map<string, string> {
  const entries = new Map<string, string>()
  let body: ReturnType<typeof parseSnapshot>['body']

  try { ({ body } = parseSnapshot(source, { ecmaVersion: 'latest' })) }
  catch (error) { throw new Error(`Invalid Vitest snapshot file: ${path}`, { cause: error }) }

  for (let i = 0, n = body.length; i < n; i++) {
    const statement = body[i]

    if (statement.type === 'ExpressionStatement' && statement.expression.type === 'AssignmentExpression') {
      const { left, operator, right } = statement.expression

      if (operator === '=' && left.type === 'MemberExpression' && left.computed &&
        left.object.type === 'Identifier' && left.object.name === 'exports') {
        const key = snapshotLiteral(left.property)
        const value = snapshotLiteral(right)

        if (key !== undefined && value !== undefined && !entries.has(key)) {
          entries.set(key, value.startsWith('\n') && value.endsWith('\n') ? value.slice(1, -1) : value)
          continue
        }
      }
    }

    throw new Error(`Unsupported snapshot entry in ${path}:${statement.start}`)
  }

  return entries
}

function snapshotLiteral(node: Expression | Pattern | PrivateIdentifier): string | undefined {
  if (node.type === 'Literal' && typeof node.value === 'string') return node.value
  if (node.type === 'TemplateLiteral' && node.expressions.length === 0) {
    return node.quasis[0]?.value.cooked ?? undefined
  }
}

export async function configureSnapshots(file: string, update: boolean, vitestAlias: boolean) {
  const path = resolve(dirname(file), '__snapshots__', `${basename(file)}.snap`)
  let original = ''

  try { original = await readFile(path, 'utf8') }
  catch (error) { if (!missing(error)) throw error }

  const legacy = original.startsWith('// Vitest Snapshot ')

  if (legacy && !vitestAlias && !update) throw new Error(`Legacy snapshot file ${path}; run with --update to regenerate it`)

  const entries: unknown = original && !legacy ? JSON.parse(original) : {}

  if (!entries || typeof entries !== 'object' || Array.isArray(entries)
    || Object.values(entries).some(value => typeof value !== 'string')) {
    throw new Error(`Invalid custom-test-runner snapshot file: ${path}`)
  }

  state = {
    file, path, update, vitestAlias, legacy: legacy && vitestAlias, dirty: false,
    values: legacy && vitestAlias ? legacySnapshots(original, path) : new Map(Object.entries(entries)),
    original, counters: new Map(), inline: [], files: new Map(),
  }
  serializers.length = 0
}

function useState() {
  const test = assertions.getStore()

  if (!state || !test) throw new Error('Snapshots must be asserted inside a running test')

  return { state, test }
}

function print(value: unknown) {
  return format(value, {
    ...(state?.vitestAlias && { escapeRegex: true, escapeString: false, printFunctionName: false }),
    plugins: [...serializers, plugins.ReactTestComponent, plugins.ReactElement, plugins.DOMElement, plugins.DOMCollection],
    printBasicPrototype: false,
  })
}

export function addSnapshotSerializer(plugin: Plugin) {
  serializers.unshift(plugin)
}

function compare(actual: string, expected: string | undefined, label: string) {
  return {
    pass: expected === actual,
    message: () => expected === undefined
      ? `Missing snapshot (${label}); run with --update to write it.\nReceived:\n${actual}`
      : `Snapshot ${label} ${expected === actual ? 'unexpectedly matched' : 'mismatched'}.\nExpected:\n${expected}\nReceived:\n${actual}`,
  }
}

function snapshot(value: unknown, hint?: string, negate?: boolean) {
  const { state, test } = useState()
  const label = hint ? `${test.name}${state.legacy ? ' > ' : ': '}${hint}` : test.name
  const count = (state.counters.get(label) ?? 0) + 1

  state.counters.set(label, count)
  const key = `${label} ${count}`
  const actual = print(value)

  if (state.update && !negate && state.values.get(key) !== actual) {
    state.values.set(key, actual)
    state.dirty = true
  }

  return compare(actual, state.values.get(key), key)
}

export function snapshotCheckpoint(): (() => void) | undefined {
  const previous = state

  if (!previous) return

  const counters = new Map(previous.counters)
  const values = previous.update ? new Map(previous.values) : previous.values
  const files = previous.update ? new Map(previous.files) : previous.files
  const { dirty } = previous
  const inlineLength = previous.inline.length

  return () => {
    previous.counters = counters
    previous.values = values
    previous.files = files
    previous.dirty = dirty
    previous.inline.length = inlineLength
  }
}

function inline(value: unknown, expected: string | undefined, method: string, negate: boolean) {
  const { state } = useState()
  const actual = print(value)
  const trimmed = expected?.includes('\n')
    ? expected.trim().split('\n').map((line, index) => {
        const indent = expected.match(/^\n([ \t]+)/)?.[1]

        return index && indent && line.startsWith(indent) ? line.slice(indent.length) : line
      }).join('\n')
    : expected

  if (!state.update || negate || actual === trimmed) return compare(actual, trimmed, method)

  for (const line of new Error().stack?.split('\n') ?? []) {
    const frame = line.match(/(?:\(|at )((?:file:\/\/|\/|[A-Za-z]:[\\/]).+?):(\d+):(\d+)\)?$/)

    if (!frame) continue

    const file = frame[1].startsWith('file://') ? fileURLToPath(frame[1]) : frame[1]

    if (resolve(file) !== state.file) continue

    state.inline.push({ line: Number(frame[2]), column: Number(frame[3]), method, value: actual })

    return compare(actual, actual, method)
  }

  throw new Error(`Cannot locate ${method} in ${state.file}`)
}

function applyProperties(context: MatcherContext, actual: unknown, properties: object) {
  function merge(value: unknown, subset: object, seen: WeakMap<object, unknown>): unknown {
    if (subset && 'asymmetricMatch' in subset && typeof subset.asymmetricMatch === 'function') {
      if (!subset.asymmetricMatch(value)) throw new Error('Snapshot properties did not match received value')

      return subset
    }
    if (!value || typeof value !== 'object') throw new Error('Snapshot properties require an object value')
    if (seen.has(value)) return seen.get(value)

    const copy = Array.isArray(value) ? [...value] : { ...value }

    seen.set(value, copy)

    for (const [key, expected] of Object.entries(subset)) {
      const received = Reflect.get(value, key)

      if (expected && typeof expected === 'object') Reflect.set(copy, key, merge(received, expected, seen))
      else if (!Reflect.has(value, key) || !context.equals(expected, received)) {
        throw new Error(`Snapshot property '${key}' did not match received value`)
      }
    }

    return copy
  }

  return merge(actual, properties, new WeakMap())
}

function thrown(context: MatcherContext, value: unknown) {
  const snapshotError = (error: unknown) =>
    !state?.vitestAlias && error instanceof Error ? error.message : error

  if (context.promise === 'rejects') return snapshotError(value)
  if (typeof value !== 'function') throw new TypeError('Expected a function or rejected promise')

  try { value() }
  catch (error) { return snapshotError(error) }

  throw new Error('Expected the function to throw before matching a snapshot')
}

export const snapshotMatchers = {
  toMatchSnapshot(this: MatcherContext, value: unknown, properties?: object | string, hint?: string) {
    if (properties && typeof properties === 'object') value = applyProperties(this, value, properties)

    return snapshot(value, typeof properties === 'string' ? properties : hint, this.isNot)
  },
  toMatchInlineSnapshot(this: MatcherContext, value: unknown, properties?: object | string, expected?: string) {
    if (properties && typeof properties === 'object') value = applyProperties(this, value, properties)

    return inline(value, typeof properties === 'string' ? properties : expected, 'toMatchInlineSnapshot', this.isNot ?? false)
  },
  toThrowErrorMatchingSnapshot(this: MatcherContext, value: unknown, hint?: string) {
    return snapshot(thrown(this, value), hint, this.isNot)
  },
  toThrowErrorMatchingInlineSnapshot(this: MatcherContext, value: unknown, expected?: string) {
    return inline(thrown(this, value), expected, 'toThrowErrorMatchingInlineSnapshot', this.isNot ?? false)
  },
  toMatchFileSnapshot(this: MatcherContext, value: unknown, path: string) {
    const { state } = useState()
    const file = resolve(dirname(state.file), path)
    const actual = typeof value === 'string' ? value : print(value)

    if (state.update && !this.isNot) {
      const pending = state.files.get(file)

      if (pending !== undefined && pending !== actual) throw new Error(`Conflicting file snapshot updates: ${file}`)

      state.files.set(file, actual)

      return compare(actual, actual, path)
    }

    let expected: string | undefined

    try { expected = readFileSync(file, 'utf8') }
    catch (error) { if (!missing(error)) throw error }

    return compare(actual, expected, path)
  },
}

export async function saveSnapshots() {
  if (!state?.update) return
  if (state.inline.length) await updateInline(state)
  if (state.dirty) {
    const content = state.legacy
      ? `// Vitest Snapshot v1, https://vitest.dev/guide/snapshot.html\n\n${[...state.values]
        .map(([key, value]) => `exports[${JSON.stringify(key)}] = ${JSON.stringify(value.includes('\n') ? `\n${value}\n` : value)};\n`)
        .join('\n')}`
      : `${JSON.stringify(Object.fromEntries(state.values), null, 2)}\n`

    if (state.original !== content) {
      await mkdir(dirname(state.path), { recursive: true })
      await writeFile(state.path, content)
    }
  }

  for (const [file, value] of state.files) {
    await mkdir(dirname(file), { recursive: true })
    await writeFile(file, value)
  }
}
