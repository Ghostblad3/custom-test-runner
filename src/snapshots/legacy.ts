import type { Expression, Pattern, PrivateIdentifier, Program } from 'acorn'

export async function parseLegacySnapshots(source: string, path: string): Promise<Map<string, string>> {
  const { parse } = await import('acorn')
  const entries = new Map<string, string>()
  let body: Program['body']

  try {
    ;({ body } = parse(source, { ecmaVersion: 'latest' }))
  } catch (error) {
    throw new Error(`Invalid Vitest snapshot file: ${path}`, { cause: error })
  }

  for (let i = 0, n = body.length; i < n; i++) {
    const statement = body[i]

    if (statement.type === 'ExpressionStatement' && statement.expression.type === 'AssignmentExpression') {
      const { left, operator, right } = statement.expression

      if (
        operator === '=' &&
        left.type === 'MemberExpression' &&
        left.computed &&
        left.object.type === 'Identifier' &&
        left.object.name === 'exports'
      ) {
        const key = readSnapshotString(left.property)
        const value = readSnapshotString(right)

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

function readSnapshotString(node: Expression | Pattern | PrivateIdentifier): string | undefined {
  if (node.type === 'Literal' && typeof node.value === 'string') return node.value
  if (node.type === 'TemplateLiteral' && node.expressions.length === 0) {
    return node.quasis[0]?.value.cooked ?? undefined
  }
}
