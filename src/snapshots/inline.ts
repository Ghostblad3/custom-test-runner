import { writeFile, readFile } from 'node:fs/promises';

export interface InlineEdit {
  line: number;
  column: number;
  method: string;
  value: string;
}

export interface InlineSnapshotState {
  file: string;
  inline: InlineEdit[];
}

interface Candidate {
  start: number;
  end: number;
  column: number;
  insert: boolean;
}

/**
 * Locates pending inline snapshot calls in a single AST walk.
 * @param state Snapshot or runtime state to update.
 * @returns The Promise<void> produced by updateInline.
 */
export async function updateInline(state: InlineSnapshotState): Promise<void> {
  const source = await readFile(state.file, 'utf8');
  const { parseSync, Visitor } = await import('rolldown/utils');
  const parsed = parseSync(state.file, source, {
    sourceType: 'unambiguous',
    preserveParens: false,
  });
  const errors = parsed.errors;

  if (errors.length) {
    const diagnostics = errors.map((error) => error.codeframe ?? error.message).join('\n');

    throw new SyntaxError(`Cannot parse module for inline snapshots: ${state.file}\n${diagnostics}`);
  }

  const lines = [0];

  for (let offset = source.indexOf('\n'); offset !== -1; offset = source.indexOf('\n', offset + 1)) {
    lines.push(offset + 1);
  }

  const byMethod = new Map<string, Map<number, Candidate[]>>();

  for (let i = 0, n = state.inline.length; i < n; i++) {
    const { method, line } = state.inline[i];
    let locations = byMethod.get(method);

    if (!locations) {
      locations = new Map();
      byMethod.set(method, locations);
    }
    if (!locations.has(line)) {
      locations.set(line, []);
    }
  }

  new Visitor({
    /**
     * call expression.
     * @param node Syntax tree node being inspected.
     * @returns The value returned by this function (void).
     */
    CallExpression(node) {
      const { callee, arguments: args } = node;

      if (node.optional || callee.type !== 'MemberExpression' || callee.optional) {
        return;
      }

      const { property } = callee;

      if (property.type !== 'Identifier') {
        return;
      }

      const locations = byMethod.get(property.name);

      if (!locations) {
        return;
      }

      let line = 0;
      let end = lines.length;

      while (line + 1 < end) {
        const middle = (line + end) >>> 1;

        if (lines[middle] <= property.start) {
          line = middle;
        } else {
          end = middle;
        }
      }

      const candidates = locations.get(line + 1);

      if (!candidates) {
        return;
      }

      const last = args.at(-1);
      const replace = last?.type === 'TemplateLiteral' || (last?.type === 'Literal' && typeof last.value === 'string');

      candidates.push({
        start: replace ? last.start : node.end - 1,
        end: replace ? last.end : node.end - 1,
        column: property.start - lines[line] + 1,
        insert: !replace && args.length > 0,
      });
    },
  }).visit(parsed.program);

  const replacements = new Map<number, { end: number; text: string }>();

  for (let i = 0, n = state.inline.length; i < n; i++) {
    const edit = state.inline[i];
    let best: Candidate | undefined;
    let distance = Infinity;

    for (const candidate of byMethod.get(edit.method)?.get(edit.line) ?? []) {
      const delta = Math.abs(candidate.column - edit.column);

      if (delta < distance) {
        best = candidate;
        distance = delta;
      }
    }

    if (!best) {
      throw new Error(`Cannot update ${edit.method} at ${state.file}:${edit.line}:${edit.column}`);
    }

    let previous = best.start - 1;

    if (best.insert) {
      while (previous >= 0 && /\s/.test(source[previous])) {
        previous--;
      }
    }

    const prefix = best.insert && source[previous] !== ',' ? ', ' : '';
    const text = prefix + JSON.stringify(edit.value);

    if (replacements.has(best.start) && replacements.get(best.start)?.text !== text) {
      throw new Error(`Conflicting inline snapshots at ${state.file}:${edit.line}`);
    }

    replacements.set(best.start, { end: best.end, text });
  }

  const parts: string[] = [];
  let offset = 0;

  for (const [start, { end, text }] of [...replacements].sort(([a], [b]) => a - b)) {
    if (start < offset) {
      throw new Error(`Overlapping inline snapshot edits in ${state.file}`);
    }

    parts.push(source.slice(offset, start), text);
    offset = end;
  }

  parts.push(source.slice(offset));
  const result = parts.join('');

  if (result !== source) {
    await writeFile(state.file, result);
  }
}
