import type { CallExpression, Expression, Node } from 'acorn'
import { parse } from 'acorn'
import MagicString from 'magic-string'
import { ssrDynamicImportKey, ssrImportKey } from 'vite/module-runner'

/** Identifies an AST identifier without treating similarly named properties as bindings. */
function isNamed(node: Node, name: string): boolean {
  return node.type === 'Identifier' && 'name' in node && node.name === name
}

/** Recognizes mock APIs that Vite must move ahead of static imports. */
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
  ) {
    return node
  }
}

/** Finds imports of the runner API that need to move beside hoisted mock calls. */
function importCall(node?: Expression | null): CallExpression | undefined {
  if (
    node?.type === 'AwaitExpression' &&
    node.argument.type === 'CallExpression' &&
    isNamed(node.argument.callee, ssrImportKey)
  ) {
    return node.argument
  }
}

/** Replaces transformed dynamic imports with the literal IDs consumed by mock registration. */
function rewriteTarget(call: CallExpression, source: MagicString): void {
  const first = call.arguments[0]
  if (first?.type !== 'CallExpression' || !isNamed(first.callee, ssrDynamicImportKey)) return
  const literal = first.arguments[0]
  if (literal?.type !== 'Literal' || typeof literal.value !== 'string') {
    throw new Error('Module mock import() requires a string literal')
  }
  source.overwrite(first.start, first.end, JSON.stringify(literal.value))
}

/** Finds dynamic doMock/doUnmock calls anywhere in the parsed module. */
function rewriteDynamicMocks(node: unknown, source: MagicString): void {
  if (!node || typeof node !== 'object') return
  if (Array.isArray(node)) {
    for (const item of node) rewriteDynamicMocks(item, source)
    return
  }
  if (!('type' in node)) return
  if (node.type === 'CallExpression') {
    const call = node as CallExpression
    if (
      call.callee.type === 'MemberExpression' &&
      (isNamed(call.callee.property, 'doMock') || isNamed(call.callee.property, 'doUnmock'))
    ) {
      rewriteTarget(call, source)
    }
  }
  for (const child of Object.values(node)) rewriteDynamicMocks(child, source)
}

/** Collects imports tied to a hoisted call and the calls themselves. */
function collectHoists(ast: ReturnType<typeof parse>) {
  const matches = new Map<Node, CallExpression[]>()
  const bindingNames = new Set<string>()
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
      ) {
        bindingNames.add(call.callee.object.object.name)
      }
    }
  }
  return { matches, bindingNames }
}

/** Moves selected statements while preserving their original source locations. */
function extractHoists(
  ast: ReturnType<typeof parse>,
  code: string,
  source: MagicString,
  matches: Map<Node, CallExpression[]>,
  bindingNames: Set<string>,
) {
  const apiImports: string[] = []
  const hoists: string[] = []
  for (const statement of ast.body) {
    const declarations = statement.type === 'VariableDeclaration' ? statement.declarations : []
    const calls = matches.get(statement) ?? []
    for (const call of calls) rewriteTarget(call, source)
    const apiImport = declarations.some(
      ({ id, init }) => id.type === 'Identifier' && bindingNames.has(id.name) && importCall(init),
    )
    if (!apiImport && !calls.length) continue

    const target = apiImport ? apiImports : hoists
    target.push(source.slice(statement.start, statement.end))
    // Keep source offsets and line numbers stable for subsequent transforms and stack traces.
    source.overwrite(
      statement.start,
      statement.end,
      code.slice(statement.start, statement.end).replace(/[^\r\n]/g, ' '),
    )
  }
  return { apiImports, hoists }
}

/** Adjusts inline source-map offsets after adding statements before the module body. */
function preserveSourceMap(code: string, prefix: string): string {
  return `${prefix}${code}`.replace(
    /^(\/\/# sourceMappingURL=data:application\/json[^,]*,)([A-Za-z0-9+/=]+)$/m,
    (_, head: string, data: string) => {
      const map = JSON.parse(Buffer.from(data, 'base64').toString('utf8'))
      map.mappings = ';'.repeat(prefix.split('\n').length - 1) + map.mappings
      return head + Buffer.from(JSON.stringify(map)).toString('base64')
    },
  )
}

/** Moves Vitest-compatible mock declarations ahead of transformed static imports. */
export function rewriteHoists(code: string): string {
  // Scan common modules once; detailed mock detection only runs on candidate files.
  if (!/\.(?:doMock|doUnmock|mock|unmock|hoisted)\s*\(/.test(code)) return code
  const hasHoists = /\.(?:mock|unmock|hoisted)\s*\(/.test(code)
  const hasTypedMocks =
    /\.(?:doMock|doUnmock)\s*\(\s*__vite_ssr_dynamic_import__/.test(code)
  if (!hasHoists && !hasTypedMocks) return code

  const ast = parse(code, { ecmaVersion: 'latest', sourceType: 'module' })
  const source = new MagicString(code)
  if (hasTypedMocks) rewriteDynamicMocks(ast, source)

  const { matches, bindingNames } = collectHoists(ast)
  const { apiImports, hoists } = extractHoists(ast, code, source, matches, bindingNames)
  if (!hoists.length) return source.toString()

  const prefix = `${[...apiImports, ...hoists].join('\n')}\n`
  return preserveSourceMap(source.toString(), prefix)
}
