import { type ESTree, parse, Visitor } from 'rolldown/utils';
import MagicString from 'magic-string';
import { ssrDynamicImportKey, ssrImportKey } from 'vite/module-runner';

/**
 * Identifies an AST identifier without treating similarly named properties as bindings.
 * @param node Syntax tree node being inspected.
 * @param name Name used to identify the test, option, or operation.
 * @returns The boolean produced by isNamed.
 */
function isNamed(node: ESTree.Node, name: string): boolean {
  return node.type === 'Identifier' && node.name === name;
}

/**
 * Recognizes mock APIs that Vite must move ahead of static imports.
 * @param node Syntax tree node being inspected.
 * @returns The ESTree.CallExpression | undefined produced by getHoistableCall.
 */
function getHoistableCall(node?: ESTree.Expression | null): ESTree.CallExpression | undefined {
  if (node?.type !== 'CallExpression' || node.callee.type !== 'MemberExpression') {
    return;
  }

  const { object, property } = node.callee;

  if (!['mock', 'unmock', 'hoisted'].some((name) => isNamed(property, name))) {
    return;
  }
  if (isNamed(object, 'vi') || isNamed(object, 'vitest')) {
    return node;
  }
  if (
    object.type === 'MemberExpression' &&
    (isNamed(object.property, 'vi') || isNamed(object.property, 'vitest')) &&
    object.object.type === 'Identifier' &&
    /^__vite_ssr_import_\d+__$/.test(object.object.name)
  ) {
    return node;
  }
}

/**
 * Finds imports of the runner API that need to move beside hoisted mock calls.
 * @param node Syntax tree node being inspected.
 * @returns The ESTree.CallExpression | undefined produced by getDynamicImportCall.
 */
function getDynamicImportCall(node?: ESTree.Expression | null): ESTree.CallExpression | undefined {
  if (
    node?.type === 'AwaitExpression' &&
    node.argument.type === 'CallExpression' &&
    isNamed(node.argument.callee, ssrImportKey)
  ) {
    return node.argument;
  }
}

/**
 * Replaces transformed dynamic imports with the literal IDs consumed by mock registration.
 * @param call Call expression being rewritten or inspected.
 * @param source Source text or object to transform.
 * @returns Nothing.
 */
function rewriteMockImportArgument(call: ESTree.CallExpression, source: MagicString): void {
  const first = call.arguments[0];

  if (first?.type !== 'CallExpression' || !isNamed(first.callee, ssrDynamicImportKey)) {
    return;
  }

  const literal = first.arguments[0];

  if (literal?.type !== 'Literal' || typeof literal.value !== 'string') {
    throw new Error('Module mock import() requires a string literal');
  }

  source.overwrite(first.start, first.end, JSON.stringify(literal.value));
}

/**
 * Rewrites transformed dynamic imports passed to doMock and doUnmock calls.
 * @param ast Parsed syntax tree being inspected or transformed.
 * @param source Source text or object to transform.
 * @returns Nothing.
 */
function rewriteDynamicMocks(ast: ESTree.Program, source: MagicString): void {
  new Visitor({
    /**
     * call expression.
     * @param call Call expression being rewritten or inspected.
     * @returns The value returned by this function (void).
     */
    CallExpression(call) {
      if (
        call.callee.type === 'MemberExpression' &&
        (isNamed(call.callee.property, 'doMock') || isNamed(call.callee.property, 'doUnmock'))
      ) {
        rewriteMockImportArgument(call, source);
      }
    },
  }).visit(ast);
}

/**
 * Collects imports tied to a hoisted call and the calls themselves.
 * @param ast Parsed syntax tree being inspected or transformed.
 * @returns The value returned by this function ({ matches: Map<ESTree.Node, ESTree.CallExpression[]>; bindingNames: Set<string>; }).
 */
function collectHoists(ast: ESTree.Program) {
  const matches = new Map<ESTree.Node, ESTree.CallExpression[]>();
  const bindingNames = new Set<string>();

  for (let i = 0, n = ast.body.length; i < n; i++) {
    const statement = ast.body[i];
    const candidates =
      statement.type === 'ExpressionStatement'
        ? [statement.expression]
        : statement.type === 'VariableDeclaration'
          ? statement.declarations.map((declaration) => declaration.init)
          : [];
    const calls: ESTree.CallExpression[] = [];

    for (let j = 0, m = candidates.length; j < m; j++) {
      const call = getHoistableCall(candidates[j]);

      if (call) {
        calls.push(call);
      }
    }

    if (calls.length) {
      matches.set(statement, calls);
    }

    for (let j = 0, m = calls.length; j < m; j++) {
      const call = calls[j];

      if (
        call.callee.type === 'MemberExpression' &&
        call.callee.object.type === 'MemberExpression' &&
        call.callee.object.object.type === 'Identifier'
      ) {
        bindingNames.add(call.callee.object.object.name);
      }
    }
  }

  return { matches, bindingNames };
}

/**
 * Moves selected statements while preserving their original source locations.
 * @param ast Parsed syntax tree being inspected or transformed.
 * @param code Source code being compiled or transformed.
 * @param source Source text or object to transform.
 * @param matches Collected matcher call sites or other match records.
 * @param bindingNames Names already bound in the transformed module.
 * @returns The value returned by this function ({ apiImports: string[]; hoists: string[]; }).
 */
function extractHoists(
  ast: ESTree.Program,
  code: string,
  source: MagicString,
  matches: Map<ESTree.Node, ESTree.CallExpression[]>,
  bindingNames: Set<string>,
) {
  const apiImports: string[] = [];
  const hoists: string[] = [];

  for (let i = 0, n = ast.body.length; i < n; i++) {
    const statement = ast.body[i];
    const declarations = statement.type === 'VariableDeclaration' ? statement.declarations : [];
    const calls = matches.get(statement) ?? [];

    for (let j = 0, m = calls.length; j < m; j++) {
      rewriteMockImportArgument(calls[j], source);
    }

    const apiImport = declarations.some(
      ({ id, init }) => id.type === 'Identifier' && bindingNames.has(id.name) && getDynamicImportCall(init),
    );

    if (!apiImport && !calls.length) {
      continue;
    }

    const target = apiImport ? apiImports : hoists;

    target.push(source.slice(statement.start, statement.end));
    // Keep source offsets and line numbers stable for subsequent transforms and stack traces.
    source.overwrite(
      statement.start,
      statement.end,
      code.slice(statement.start, statement.end).replace(/[^\r\n]/g, ' '),
    );
  }

  return { apiImports, hoists };
}

/**
 * Adjusts inline source-map offsets after adding statements before the module body.
 * @param code Source code being compiled or transformed.
 * @param prefix Text added before the transformed source.
 * @returns The string produced by preserveSourceMap.
 */
function preserveSourceMap(code: string, prefix: string): string {
  return `${prefix}${code}`.replace(
    /^(\/\/# sourceMappingURL=data:application\/json[^,]*,)([A-Za-z0-9+/=]+)$/m,
    (_, head: string, data: string) => {
      const map = JSON.parse(Buffer.from(data, 'base64').toString('utf8'));

      map.mappings = ';'.repeat(prefix.split('\n').length - 1) + map.mappings;

      return head + Buffer.from(JSON.stringify(map)).toString('base64');
    },
  );
}

/**
 * Moves Vitest-compatible mock declarations ahead of transformed static imports.
 * @param code Source code being compiled or transformed.
 * @param id Module identifier or specifier being processed.
 * @returns The rewritten source.
 */
async function rewriteHoists(code: string, id: string): Promise<string> {
  // Scan common modules once; detailed mock detection only runs on candidate files.
  if (!/\.(?:doMock|doUnmock|mock|unmock|hoisted)\s*\(/.test(code)) {
    return code;
  }

  const hasHoists = /\.(?:mock|unmock|hoisted)\s*\(/.test(code);
  const hasTypedMocks = /\.(?:doMock|doUnmock)\s*\(\s*__vite_ssr_dynamic_import__/.test(code);

  if (!hasHoists && !hasTypedMocks) {
    return code;
  }

  const parsed = await parse(id, code, { lang: 'js', sourceType: 'module', preserveParens: false });
  const errors = parsed.errors;

  if (errors.length) {
    const diagnostics = errors.map((error) => error.codeframe ?? error.message).join('\n');

    throw new SyntaxError(`Cannot parse module for mock hoisting: ${id}\n${diagnostics}`);
  }

  const ast = parsed.program;
  const source = new MagicString(code);

  if (hasTypedMocks) {
    rewriteDynamicMocks(ast, source);
  }

  const { matches, bindingNames } = collectHoists(ast);
  const { apiImports, hoists } = extractHoists(ast, code, source, matches, bindingNames);

  if (!hoists.length) {
    return source.toString();
  }

  const prefix = `${[...apiImports, ...hoists].join('\n')}\n`;

  return preserveSourceMap(source.toString(), prefix);
}

/** Creates a source transform that caches mock-hoist rewrites by module ID and source. */
export function createHoistTransform() {
  const cache = new Map<string, { source: string; rewritten: string }>();

  return async (source: string, id: string): Promise<string> => {
    const cachedTransform = cache.get(id);

    if (cachedTransform?.source === source) {
      return cachedTransform.rewritten;
    }

    const rewritten = await rewriteHoists(source, id);

    cache.set(id, { source, rewritten });

    return rewritten;
  };
}
