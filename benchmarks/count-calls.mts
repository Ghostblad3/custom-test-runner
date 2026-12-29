// Builds an instrumented copy of src/ (in .instrumented/) where every function increments a
// per-process counter, runs the vueuse "unit" project once with it, and writes a markdown report.
import { spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, relative, resolve } from 'node:path'
import ts from 'typescript'

const root = resolve(import.meta.dirname, '..')
const out = join(root, '.instrumented')
const countsDir = mkdtempSync(join(tmpdir(), 'fn-counts-'))
const report = resolve(root, process.env.REPORT ?? 'FUNCTION-CALLS.md')

const prologue = `const __c = (k: string) => {
  const g = globalThis as any
  if (!g.__fc) {
    g.__fc = new Map<string, number>()
    const file = process.env.FN_COUNT_DIR + '/' + process.pid + '-' + Math.random().toString(36).slice(2) + '.json'
    // Worker threads are terminated without exit hooks, so flush eagerly (throttled).
    g.__flush = () => process.getBuiltinModule('fs').writeFileSync(file, JSON.stringify([...g.__fc]))
    g.__last = 0
    process.on('exit', g.__flush)
  }
  g.__fc.set(k, (g.__fc.get(k) ?? 0) + 1)
  const now = Date.now()
  if (now - g.__last > 25) { g.__last = now; g.__flush() }
  else if (!g.__t) g.__t = setTimeout(() => { g.__t = undefined; g.__last = Date.now(); g.__flush() }, 10).unref()
}
`

function nameOf(node: ts.Node, sf: ts.SourceFile): string {
  const own = (node as { name?: ts.Node }).name
  if (ts.isConstructorDeclaration(node)) {
    const cls = node.parent as ts.ClassLikeDeclaration
    return `${cls.name?.text ?? 'anonymous'}.constructor`
  }
  let name = own ? own.getText(sf) : undefined
  if (!name) {
    const p = node.parent
    if (ts.isVariableDeclaration(p) || ts.isPropertyAssignment(p) || ts.isPropertyDeclaration(p))
      name = p.name.getText(sf)
    else if (ts.isBinaryExpression(p)) name = p.left.getText(sf)
    else name = `<anonymous@${sf.getLineAndCharacterOfPosition(node.getStart(sf)).line + 1}>`
  }
  const owner = node.parent && ts.isClassLike(node.parent) ? node.parent.name?.text : undefined
  return owner ? `${owner}.${name}` : name
}

function instrument(file: string, text: string): string {
  const sf = ts.createSourceFile(file, text, ts.ScriptTarget.ES2023, true)
  const edits: { pos: number; end: number; text: string }[] = []
  const visit = (node: ts.Node) => {
    if (ts.isFunctionLike(node) && 'body' in node && node.body) {
      const key = JSON.stringify(`${file}:${nameOf(node, sf)}`)
      const body = node.body as ts.ConciseBody
      if (ts.isBlock(body)) {
        let pos = body.getStart(sf) + 1
        if (ts.isConstructorDeclaration(node)) {
          const superCall = body.statements.find(
            (s) =>
              ts.isExpressionStatement(s) &&
              ts.isCallExpression(s.expression) &&
              s.expression.expression.kind === ts.SyntaxKind.SuperKeyword,
          )
          if (superCall) pos = superCall.end
        }
        edits.push({ pos, end: pos, text: `__c(${key});` })
      } else {
        edits.push({ pos: body.getStart(sf), end: body.getStart(sf), text: `(__c(${key}), ` })
        edits.push({ pos: body.end, end: body.end, text: ')' })
      }
    }
    ts.forEachChild(node, visit)
  }
  visit(sf)
  edits.sort((a, b) => b.pos - a.pos || b.end - a.end)
  let result = text
  for (const e of edits) result = result.slice(0, e.pos) + e.text + result.slice(e.end)
  const shebang = /^#!.*\n/.exec(result)?.[0] ?? ''
  return shebang + prologue + result.slice(shebang.length)
}

function walk(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
    d.isDirectory() ? walk(join(dir, d.name)) : d.name.endsWith('.ts') ? [join(dir, d.name)] : [],
  )
}

rmSync(out, { recursive: true, force: true })
for (const file of walk(join(root, 'src'))) {
  const rel = relative(root, file)
  const target = join(out, rel)
  mkdirSync(join(target, '..'), { recursive: true })
  writeFileSync(target, instrument(rel, readFileSync(file, 'utf8')))
}
writeFileSync(
  join(out, 'tsconfig.json'),
  JSON.stringify({
    extends: '../tsconfig.json',
    compilerOptions: { rootDir: 'src', outDir: 'dist', declaration: false, noEmitOnError: false },
    include: ['src'],
  }),
)
spawnSync(join(root, 'node_modules/.bin/tsc'), ['-p', join(out, 'tsconfig.json')], { stdio: 'inherit' })

const cwd = resolve(root, '../vueuse')
const started = Date.now()
const run = spawnSync(
  process.execPath,
  [join(out, 'dist/cli.js'), 'run', '--maxWorkers=4', '--config', join(root, 'benchmarks/vueuse.compat.mts')],
  {
    cwd,
    env: { ...process.env, TZ: 'UTC-1', VUEUSE_PROJECT: 'unit', FN_COUNT_DIR: countsDir },
    encoding: 'utf8',
    maxBuffer: 1 << 28,
  },
)
const seconds = ((Date.now() - started) / 1000).toFixed(1)
const tail = (run.stdout + run.stderr).trim().split('\n').slice(-8).join('\n')

const totals = new Map<string, number>()
let processes = 0
for (const f of readdirSync(countsDir)) {
  processes++
  for (const [k, v] of JSON.parse(readFileSync(join(countsDir, f), 'utf8')) as [string, number][])
    totals.set(k, (totals.get(k) ?? 0) + v)
}
const rows = [...totals].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
const functionLines = new Map<string, number>()

function instrumentedNameOf(node: ts.Node, sf: ts.SourceFile): string {
  const own = (node as { name?: ts.Node }).name
  if (ts.isConstructorDeclaration(node)) {
    const cls = node.parent as ts.ClassLikeDeclaration
    return `${cls.name?.text ?? 'anonymous'}.constructor`
  }
  let name = own ? own.getText(sf) : undefined
  if (!name) {
    const p = node.parent
    if (ts.isVariableDeclaration(p) || ts.isPropertyAssignment(p) || ts.isPropertyDeclaration(p))
      name = p.name.getText(sf)
    else if (ts.isBinaryExpression(p)) name = p.left.getText(sf)
    else name = `<anonymous@${sf.getLineAndCharacterOfPosition(node.getStart(sf)).line + 1}>`
  }
  const owner = node.parent && ts.isClassLike(node.parent) ? node.parent.name?.text : undefined
  return owner ? `${owner}.${name}` : name
}

function findFunctionLine(file: string, name: string): number | undefined {
  const cacheKey = `${file}\0${name}`
  if (functionLines.has(cacheKey)) return functionLines.get(cacheKey)

  const source = readFileSync(resolve(root, file), 'utf8')
  const sf = ts.createSourceFile(file, source, ts.ScriptTarget.ES2023, true)
  const visit = (node: ts.Node) => {
    if (ts.isFunctionLike(node) && 'body' in node && node.body) {
      if (instrumentedNameOf(node, sf) === name) {
        const line = sf.getLineAndCharacterOfPosition(node.getStart(sf)).line + 1
        functionLines.set(cacheKey, line)
        return
      }
    }
    ts.forEachChild(node, visit)
  }
  visit(sf)
  return functionLines.get(cacheKey)
}

const reportFunction = (key: string) => {
  const separator = key.lastIndexOf(':')
  const file = key.slice(0, separator)
  const name = key.slice(separator + 1).replace(/\|/g, '\\|')
  const anonymousLine = /^<anonymous@(\d+)>$/.exec(name)?.[1]
  const line = anonymousLine ? Number(anonymousLine) : findFunctionLine(file, name)
  const anchor = line ? `#L${line}` : ''
  return `[\`${name}\`](./${file.replace(/ /g, '%20')}${anchor})`
}
const lines = [
  '# Function call counts: vueuse-unit (1 run)',
  '',
  `Custom runner src instrumented via \`benchmarks/count-calls.mts\`; exit code ${run.status}, ${seconds}s wall, counts merged from ${processes} process(es).`,
  '',
  `${rows.length} distinct functions executed, ${rows.reduce((s, r) => s + r[1], 0)} total calls. Functions never called do not appear.`,
  '',
  '| # | Function | Calls |',
  '| ---: | --- | ---: |',
  ...rows.map(([k, v], i) => `| ${i + 1} | ${reportFunction(k)} | ${v} |`),
  '',
  '## Runner output (tail)',
  '',
  '```',
  tail,
  '```',
  '',
]
writeFileSync(report, lines.join('\n'))
rmSync(countsDir, { recursive: true, force: true })
console.log(`wrote ${report}`)
