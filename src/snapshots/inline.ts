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

type AstObject = { [key: string]: unknown }

/** Walks Babel AST nodes while ignoring metadata that is not part of the syntax tree. */
function walk(node: unknown, visit: (node: AstObject) => void): void {
  if (!node || typeof node !== 'object') return
  if (Array.isArray(node)) {
    for (const item of node) walk(item, visit)
    return
  }
  if (!('type' in node) || typeof node.type !== 'string') return
  const entry: AstObject = { ...node }
  visit(entry)
  for (const value of Object.values(entry)) walk(value, visit)
}

/** Locates pending inline snapshot calls and applies their source edits from the end backward. */
export async function updateInline(state: InlineSnapshotState): Promise<void> {
  const source = await readFile(state.file, 'utf8')
  const { parse } = await import('@babel/parser')
  const ast = parse(source, {
    sourceType: 'unambiguous',
    plugins: state.file.endsWith('jsx') ? ['jsx']
      : state.file.endsWith('tsx') ? ['typescript', 'jsx']
      : /\.(?:ts|mts|cts)$/.test(state.file) ? ['typescript'] : [],
  })
  const replacements = new Map<number, { end: number; text: string }>()

  for (const edit of state.inline) {
    const candidates: { start: number; end: number; column: number; insert: boolean }[] = []
    walk(ast, (node) => {
      if (node.type !== 'CallExpression' || typeof node.end !== 'number' || !Array.isArray(node.arguments)) return
      const callee = node.callee
      if (!callee || typeof callee !== 'object' || !('property' in callee)) return
      const property = callee.property
      if (!property || typeof property !== 'object' || !('name' in property) || property.name !== edit.method) return
      if (!('start' in property) || typeof property.start !== 'number') return

      const before = source.slice(0, property.start).split('\n')
      if (before.length !== edit.line) return
      const args = node.arguments
      const last = args.at(-1)
      const replace = last?.type === 'StringLiteral' || last?.type === 'TemplateLiteral'
      candidates.push({
        start: replace ? last.start : node.end - 1,
        end: replace ? last.end : node.end - 1,
        column: before.at(-1)?.length ?? 0,
        insert: !replace && args.length > 0,
      })
    })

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
