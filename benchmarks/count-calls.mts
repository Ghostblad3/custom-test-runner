// Builds an instrumented copy of src/ (in .instrumented/) where every function increments a
// per-process counter, runs the vueuse "unit" project once with it, and writes a markdown report.
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative, resolve } from 'node:path';
import { parseSync } from 'rolldown/utils';

const root = resolve(import.meta.dirname, '..');
const out = join(root, '.instrumented');
const countsDir = mkdtempSync(join(tmpdir(), 'fn-counts-'));
const report = resolve(root, process.env.REPORT ?? 'FUNCTION-CALLS.md');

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
`;

type AstNode = { type: string; start: number; end: number; [key: string]: unknown };
const isNode = (value: unknown): value is AstNode =>
  !!value && typeof value === 'object' && typeof (value as AstNode).type === 'string';
const isFunction = (node: AstNode) =>
  node.type === 'FunctionDeclaration' || node.type === 'FunctionExpression' || node.type === 'ArrowFunctionExpression';
const textOf = (source: string, value: unknown) => (isNode(value) ? source.slice(value.start, value.end) : undefined);
function nodes(source: string, file: string) {
  const parents = new WeakMap<AstNode, AstNode>();
  const all: AstNode[] = [];
  const rootNode = parseSync(file, source, { lang: 'ts' }).program as unknown as AstNode;
  const visit = (node: AstNode) => {
    all.push(node);
    for (const value of Object.values(node)) {
      if (isNode(value)) {
        parents.set(value, node);
        visit(value);
      } else if (Array.isArray(value)) {
        for (const child of value) {
          if (isNode(child)) {
            parents.set(child, node);
            visit(child);
          }
        }
      }
    }
  };
  visit(rootNode);
  return { all, parents };
}
function nameOf(node: AstNode, source: string, parents: WeakMap<AstNode, AstNode>): string {
  const parent = parents.get(node);
  const id = isNode(node.id) ? node.id : undefined;
  let name = id ? textOf(source, id) : undefined;
  if (parent?.type === 'MethodDefinition') {
    name = textOf(source, parent.key);
  }
  if (!name && parent?.type === 'VariableDeclarator') {
    name = textOf(source, parent.id);
  }
  if (!name && (parent?.type === 'Property' || parent?.type === 'PropertyDefinition')) {
    name = textOf(source, parent.key);
  }
  if (!name && parent?.type === 'AssignmentExpression') {
    name = textOf(source, parent.left);
  }
  if (!name) {
    name = `<anonymous@${source.slice(0, node.start).split('\n').length}>`;
  }
  let ancestor = parent;
  while (ancestor && ancestor.type !== 'ClassDeclaration' && ancestor.type !== 'ClassExpression') {
    ancestor = parents.get(ancestor);
  }
  if (ancestor && (parent?.type === 'MethodDefinition' || parent?.type === 'PropertyDefinition')) {
    const cls = isNode(ancestor.id) ? textOf(source, ancestor.id) : 'anonymous';
    return `${cls}.${name}`;
  }
  return name;
}

function instrument(file: string, text: string): string {
  const { all, parents } = nodes(text, file);
  const edits: { pos: number; end: number; text: string }[] = [];
  for (const node of all) {
    const body = node.body;
    if (isFunction(node) && isNode(body)) {
      const key = JSON.stringify(`${file}:${nameOf(node, text, parents)}`);
      if (body.type === 'BlockStatement') {
        let pos = body.start + 1;
        if (parents.get(node)?.type === 'MethodDefinition' && textOf(text, parents.get(node)?.key) === 'constructor') {
          const statements = body.body as AstNode[];
          const superCall = statements.find(
            (s) =>
              s.type === 'ExpressionStatement' &&
              isNode(s.expression) &&
              s.expression.type === 'CallExpression' &&
              isNode(s.expression.callee) &&
              s.expression.callee.type === 'Super',
          );
          if (superCall) {
            pos = superCall.end;
          }
        }
        edits.push({ pos, end: pos, text: `__c(${key});` });
      } else {
        edits.push({ pos: body.start, end: body.start, text: `(__c(${key}), ` });
        edits.push({ pos: body.end, end: body.end, text: ')' });
      }
    }
  }
  edits.sort((a, b) => b.pos - a.pos || b.end - a.end);
  let result = text;
  for (const e of edits) {
    result = result.slice(0, e.pos) + e.text + result.slice(e.end);
  }
  const shebang = /^#!.*\n/.exec(result)?.[0] ?? '';
  return shebang + prologue + result.slice(shebang.length);
}

function walk(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
    d.isDirectory() ? walk(join(dir, d.name)) : d.name.endsWith('.ts') ? [join(dir, d.name)] : [],
  );
}

rmSync(out, { recursive: true, force: true });
for (const file of walk(join(root, 'src'))) {
  const rel = relative(root, file);
  const target = join(out, rel);
  mkdirSync(join(target, '..'), { recursive: true });
  writeFileSync(target, instrument(rel, readFileSync(file, 'utf8')));
}
writeFileSync(
  join(out, 'tsconfig.json'),
  JSON.stringify({
    extends: '../tsconfig.json',
    compilerOptions: { rootDir: 'src', outDir: 'dist', declaration: false, noEmitOnError: false },
    include: ['src'],
  }),
);
spawnSync(join(root, 'node_modules/.bin/tsrs'), ['--fast', '-p', join(out, 'tsconfig.json')], { stdio: 'inherit' });

const cwd = resolve(root, '../vueuse');
const started = Date.now();
const run = spawnSync(
  process.execPath,
  [join(out, 'dist/cli.js'), 'run', '--maxWorkers=4', '--config', join(root, 'benchmarks/vueuse.compat.mts')],
  {
    cwd,
    env: { ...process.env, TZ: 'UTC-1', VUEUSE_PROJECT: 'unit', FN_COUNT_DIR: countsDir },
    encoding: 'utf8',
    maxBuffer: 1 << 28,
  },
);
const seconds = ((Date.now() - started) / 1000).toFixed(1);
const tail = (run.stdout + run.stderr).trim().split('\n').slice(-8).join('\n');

const totals = new Map<string, number>();
let processes = 0;
for (const f of readdirSync(countsDir)) {
  processes++;
  for (const [k, v] of JSON.parse(readFileSync(join(countsDir, f), 'utf8')) as [string, number][]) {
    totals.set(k, (totals.get(k) ?? 0) + v);
  }
}
const rows = [...totals].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
const functionLines = new Map<string, number>();

function findFunctionLine(file: string, name: string): number | undefined {
  const cacheKey = `${file}\0${name}`;
  if (functionLines.has(cacheKey)) {
    return functionLines.get(cacheKey);
  }

  const source = readFileSync(resolve(root, file), 'utf8');
  const { all, parents } = nodes(source, file);
  for (const node of all) {
    if (isFunction(node) && isNode(node.body) && nameOf(node, source, parents) === name) {
      functionLines.set(cacheKey, source.slice(0, node.start).split('\n').length);
      break;
    }
  }
  return functionLines.get(cacheKey);
}

const reportFunction = (key: string) => {
  const separator = key.lastIndexOf(':');
  const file = key.slice(0, separator);
  const name = key.slice(separator + 1).replace(/\|/g, '\\|');
  const anonymousLine = /^<anonymous@(\d+)>$/.exec(name)?.[1];
  const line = anonymousLine ? Number(anonymousLine) : findFunctionLine(file, name);
  const anchor = line ? `#L${line}` : '';
  return `[\`${name}\`](./${file.replace(/ /g, '%20')}${anchor})`;
};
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
];
writeFileSync(report, lines.join('\n'));
rmSync(countsDir, { recursive: true, force: true });
console.log(`wrote ${report}`);
