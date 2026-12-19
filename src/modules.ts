import type { CallExpression, Expression, Node } from 'acorn'
import type { FetchResult, ModuleEvaluator, ModuleRunnerTransport } from 'vite/module-runner'
import type { ResolveMessage } from './protocol.js'
import type { MockEntry } from './vi.js'
import { builtinModules, createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import { parse } from 'acorn'
import MagicString from 'magic-string'
import {
  ESModulesEvaluator,
  ModuleRunner,
  createNodeImportMeta,
  normalizeModuleId,
  ssrDynamicImportKey,
  ssrImportKey,
} from 'vite/module-runner'
import { createCommonJsMocks } from './commonjs-mocks.js'
import { findManualMock } from './manual-mocks.js'
import { attachModuleMocks, automock } from './vi.js'

type Module = Record<string, unknown>
type Resolve = (id: string, importer: string) => Promise<string>
type ActiveContext = {
  dynamicImport: (id: string) => Promise<Module>
}

const AsyncFunction: FunctionConstructor = Object.getPrototypeOf(async () => {}).constructor

function isNamed(node: Node, name: string) {
  return node.type === 'Identifier' && 'name' in node && node.name === name
}

function hoistCall(node?: Expression | null): CallExpression | undefined {
  if (node?.type !== 'CallExpression' || node.callee.type !== 'MemberExpression') return
  const { object, property } = node.callee
  if (!['mock', 'unmock', 'hoisted'].some((name) => isNamed(property, name))) return
  if (isNamed(object, 'vi') || isNamed(object, 'vitest')) return node
  if (
    object.type === 'MemberExpression' &&
    (isNamed(object.property, 'vi') || isNamed(object.property, 'vitest')) &&
    object.object.type === 'Identifier' &&
    /^__vite_ssr_import_\d+__$/.test(object.object.name)
  )
    return node
}

function importCall(node?: Expression | null) {
  if (
    node?.type === 'AwaitExpression' &&
    node.argument.type === 'CallExpression' &&
    isNamed(node.argument.callee, ssrImportKey)
  )
    return node.argument
}

function rewriteHoists(code: string) {
  const hasHoists = /\.(?:mock|unmock|hoisted)\s*\(/.test(code)
  const hasTypedMocks = /\.(?:doMock|doUnmock)\s*\(\s*__vite_ssr_dynamic_import__/.test(code)
  if (!hasHoists && !hasTypedMocks) return code
  const ast = parse(code, { ecmaVersion: 'latest', sourceType: 'module' })
  const source = new MagicString(code)
  const apiImports: string[] = []
  const hoists: string[] = []
  const matches = new Map<Node, CallExpression[]>()
  const bindingNames = new Set<string>()

  function rewriteTarget(call: CallExpression) {
    const first = call.arguments[0]
    if (first?.type === 'CallExpression' && isNamed(first.callee, ssrDynamicImportKey)) {
      const literal = first.arguments[0]
      if (literal?.type !== 'Literal' || typeof literal.value !== 'string') {
        throw new Error('Module mock import() requires a string literal')
      }
      source.overwrite(first.start, first.end, JSON.stringify(literal.value))
    }
  }

  function rewriteDynamicMocks(node: unknown) {
    if (!node || typeof node !== 'object') return
    if (Array.isArray(node)) {
      for (const item of node) rewriteDynamicMocks(item)
      return
    }
    if (!('type' in node)) return
    if (node.type === 'CallExpression') {
      const call = node as CallExpression
      if (
        call.callee.type === 'MemberExpression' &&
        (isNamed(call.callee.property, 'doMock') || isNamed(call.callee.property, 'doUnmock'))
      )
        rewriteTarget(call)
    }
    for (const child of Object.values(node)) rewriteDynamicMocks(child)
  }
  if (hasTypedMocks) rewriteDynamicMocks(ast)

  for (const statement of ast.body) {
    const candidates =
      statement.type === 'ExpressionStatement'
        ? [statement.expression]
        : statement.type === 'VariableDeclaration'
          ? statement.declarations.map((declaration) => declaration.init)
          : []
    const calls = candidates.map(hoistCall).filter((call) => call !== undefined)
    if (calls.length) matches.set(statement, calls)
    for (const call of calls) {
      if (
        call.callee.type === 'MemberExpression' &&
        call.callee.object.type === 'MemberExpression' &&
        call.callee.object.object.type === 'Identifier'
      )
        bindingNames.add(call.callee.object.object.name)
    }
  }
  for (const statement of ast.body) {
    const declarations = statement.type === 'VariableDeclaration' ? statement.declarations : []
    const calls = matches.get(statement) ?? []
    for (const call of calls) rewriteTarget(call)
    const apiImport = declarations.some(
      ({ id, init }) => id.type === 'Identifier' && bindingNames.has(id.name) && importCall(init),
    )
    if (apiImport || calls.length) {
      const target = apiImport ? apiImports : hoists
      target.push(source.slice(statement.start, statement.end))
      source.overwrite(
        statement.start,
        statement.end,
        code.slice(statement.start, statement.end).replace(/[^\r\n]/g, ' '),
      )
    }
  }
  if (!hoists.length) return source.toString()
  const prefix = `${[...apiImports, ...hoists].join('\n')}\n`
  return `${prefix}${source.toString()}`.replace(
    /^(\/\/# sourceMappingURL=data:application\/json[^,]*,)([A-Za-z0-9+/=]+)$/m,
    (_, head: string, data: string) => {
      const map = JSON.parse(Buffer.from(data, 'base64').toString('utf8'))
      map.mappings = ';'.repeat(prefix.split('\n').length - 1) + map.mappings
      return head + Buffer.from(JSON.stringify(map)).toString('base64')
    },
  )
}

export function createModuleLoader(
  root: string,
  request: (
    message:
      | Omit<ResolveMessage, 'sequence'>
      | {
          kind: 'fetch'
          id: string
          importer?: string
          options?: unknown
        },
  ) => Promise<FetchResult | string>,
) {
  const base = new ESModulesEvaluator()
  const require = createRequire(import.meta.url)
  const commonjs = createCommonJsMocks(root)
  const contexts = new Map<string, ActiveContext>()
  const registry = new Map<string, MockEntry>()
  const manualPaths = new WeakMap<MockEntry, string>()
  const resolution = new Map<string, Promise<string>>()
  const pending: (() => Promise<void>)[] = []
  let flushing: Promise<void> | undefined
  const normalize = (id: string) => (id.startsWith('file://') ? fileURLToPath(id) : id)
  const resolve: Resolve = (id, from) => {
    const importer = normalize(from)
    const key = `${importer}\0${id}`
    let result = resolution.get(key)
    if (!result) {
      result = request({ kind: 'resolve', id, importer }).then((path) => {
        if (typeof path !== 'string') throw new Error(`Unexpected resolution for ${id}`)
        return normalize(path)
      })
      resolution.set(key, result)
    }
    return result
  }

  async function flush() {
    if (flushing) await flushing
    if (!pending.length) return
    flushing = (async () => {
      while (pending.length) await pending.shift()?.()
    })()
    try {
      await flushing
    } finally {
      flushing = undefined
    }
  }

  function original<T>(id: string, importer: string): Promise<T> {
    const context = contexts.get(normalize(importer))
    if (!context) throw new Error(`No module context for ${importer}`)
    return context.dynamicImport(id) as Promise<T>
  }

  function evaluate(entry: MockEntry, load: () => Promise<Module>) {
    return (entry.result ??= Promise.resolve().then(async () => {
      if (entry.factory) return entry.factory(load)
      const manual = manualPaths.get(entry)
      if (manual) return runner.import(manual)
      return automock(await load(), entry.spy ?? false)
    }))
  }

  function registerEsm(id: string, key: string, entry: MockEntry) {
    if (!entry.factory && !entry.spy) {
      const manual = findManualMock(root, id, key)
      if (manual) manualPaths.set(entry, manual)
    }
    registry.set(key, entry)
  }

  async function substitute<T>(id: string, importer: string, real: () => Promise<T>) {
    if (pending.length || flushing) await flush()
    if (!registry.size || id === 'custom-test-runner') return real()
    const entry = registry.get(await resolve(id, importer))
    if (!entry) return real()
    const mock = await evaluate(entry, () => real() as Promise<Module>)
    if (typeof mock !== 'object' || mock === null)
      throw new TypeError(`Mock for ${id} must return an object`)
    return mock as T
  }

  const evaluator: ModuleEvaluator = {
    startOffset: base.startOffset,
    runExternalModule: (file) => base.runExternalModule(file),
    async runInlinedModule(context, code, module) {
      const staticImport = context[ssrImportKey]
      const dynamicImport = context[ssrDynamicImportKey]
      contexts.set(normalize(module.file || module.id), { dynamicImport })
      context[ssrImportKey] = (id, metadata) =>
        substitute(id, module.file || module.id, () => staticImport(id, metadata))
      context[ssrDynamicImportKey] = (id, options) =>
        substitute(id, module.file || module.id, () => dynamicImport(id, options))
      // Vite's default evaluator seals the namespace, which prevents spying on live exports.
      await new AsyncFunction(...Object.keys(context), `"use strict";\n${rewriteHoists(code)}`)(
        ...Object.values(context),
      )
    },
  }
  const transport: ModuleRunnerTransport = {
    async invoke(payload) {
      if (payload.type !== 'custom' || payload.event !== 'vite:invoke')
        throw new Error('Unexpected Vite transport payload')
      const { name, data } = payload.data
      if (name === 'getBuiltins') {
        return { result: [...builtinModules, { type: 'RegExp', source: '^node:', flags: '' }] }
      }
      if (name === 'fetchModule') {
        const [id, importer, options] = data
        return { result: await request({ kind: 'fetch', id, importer, options }) }
      }
      throw new Error(`Unknown Vite transport method: ${name}`)
    },
  }
  const runner = new ModuleRunner(
    { transport, hmr: false, createImportMeta: createNodeImportMeta },
    evaluator,
  )
  attachModuleMocks({
    register(id, importer, entry) {
      commonjs.register(id, normalize(importer), entry)
      pending.push(async () => {
        const key = await resolve(id, importer)
        if (entry) registerEsm(id, key, entry)
        else registry.delete(key)
      })
    },
    actual: original,
    requireActual(id, importer) {
      return commonjs.actual(id, normalize(importer))
    },
    async mocked<T>(id: string, importer: string): Promise<T> {
      await flush()
      const key = await resolve(id, importer)
      const entry = registry.get(key) ?? {}
      registerEsm(id, key, entry)
      return evaluate(entry, () => original<Module>(id, importer)) as Promise<T>
    },
    reset() {
      runner.clearCache()
    },
  })
  return {
    async importEntry(path: string, refresh: boolean) {
      if (refresh) {
        if (/\.(?:cjs|cts)$/.test(path)) {
          const entry = require.resolve(path)
          delete require.cache[entry]
          require(entry)
          return
        }
        for (const module of runner.evaluatedModules.getModulesByFile(normalizeModuleId(path)) ?? []) {
          runner.evaluatedModules.invalidateModule(module)
        }
      }
      await runner.import(path)
    },
    async close() {
      commonjs.close()
      await runner.close()
    },
  }
}
