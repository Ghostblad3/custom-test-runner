import { writeFile, readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

export interface InlineEdit {
  line: number
  column: number
  method: string
  value: string
}

export interface InlineSnapshotState {
  file: string
  inline: InlineEdit[]
}

/** Locates pending inline snapshot calls and applies their source edits from the end backward. */
export async function updateInline(state: InlineSnapshotState): Promise<void> {
  const source = await readFile(state.file, 'utf8')
  const { parseSync, Visitor } = await import('rolldown/utils')
  const parsed = parseSync(state.file, source, {
    sourceType: 'unambiguous',
    preserveParens: false,
  })
  const errors = parsed.errors
  if (errors.length) {
    const diagnostics = errors.map((error) => error.codeframe ?? error.message).join('\n')
    throw new SyntaxError(`Cannot parse module for inline snapshots: ${state.file}\n${diagnostics}`)
  }
  const ast = parsed.program
  const replacements = new Map<number, { end: number; text: string }>()

  for (const edit of state.inline) {
    const candidates: { start: number; end: number; column: number; insert: boolean }[] = []
    new Visitor({
      CallExpression(node) {
        const { callee, arguments: args } = node
        if (node.optional || callee.type !== 'MemberExpression' || callee.optional) return
        const { property } = callee
        if (property.type !== 'Identifier' || property.name !== edit.method) return
        const before = source.slice(0, property.start).split('\n')
        if (before.length !== edit.line) return
        const last = args.at(-1)
        const replace = last?.type === 'TemplateLiteral' ||
          (last?.type === 'Literal' && typeof last.value === 'string')
        candidates.push({
          start: replace ? last.start : node.end - 1,
          end: replace ? last.end : node.end - 1,
          column: before.at(-1)?.length ?? 0,
          insert: !replace && args.length > 0,
        })
      },
    }).visit(ast)

    candidates.sort((a, b) => Math.abs(a.column + 1 - edit.column) - Math.abs(b.column + 1 - edit.column))
    const best = candidates[0]
    if (!best) throw new Error(`Cannot update ${edit.method} at ${state.file}:${edit.line}:${edit.column}`)
    const prefix = best.insert && !source.slice(0, best.start).trimEnd().endsWith(',') ? ', ' : ''
    const text = prefix + JSON.stringify(edit.value)
    if (replacements.has(best.start) && replacements.get(best.start)?.text !== text) {
      throw new Error(`Conflicting inline snapshots at ${state.file}:${edit.line}`)
    }
    replacements.set(best.start, { end: best.end, text })
  }

  // Reverse-order edits keep earlier AST offsets valid as the source string changes.
  let result = source
  for (const [start, { end, text }] of [...replacements].sort(([a], [b]) => b - a)) {
    result = result.slice(0, start) + text + result.slice(end)
  }
  if (result !== source) await writeFile(state.file, result)
}
