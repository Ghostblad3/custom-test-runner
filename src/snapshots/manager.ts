import { readFileSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { basename, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { format, plugins, type Plugin } from '@vitest/pretty-format';
import { assertions } from '../runner/context.js';
import type { MatcherContext } from '../assertion/runtime.js';
import { updateInline, type InlineEdit } from './inline.js';
import { parseLegacySnapshots } from './legacy.js';

interface SnapshotState {
  file: string;
  path: string;
  update: boolean;
  vitestAlias: boolean;
  legacy: boolean;
  dirty: boolean;
  values: Map<string, string>;
  original: string;
  counters: Map<string, number>;
  inline: InlineEdit[];
  files: Map<string, string>;
}

let state: SnapshotState | undefined;
const serializers: Plugin[] = [];

/**
 * Checks whether a filesystem operation failed because its target does not exist.
 * @param error Thrown value or error being handled.
 * @returns The value returned by this function (boolean).
 */
function isMissingFileError(error: unknown) {
  return typeof error === 'object' && error !== null && 'code' in error && error.code === 'ENOENT';
}

/**
 * Loads snapshot state for one test file and validates its snapshot file format.
 * @param file Test or configuration file path being processed.
 * @param update Whether existing snapshots or state should be updated.
 * @param vitestAlias Whether to enable the `vitest` compatibility alias.
 * @returns The value returned by this function (Promise<void>).
 */
export async function configureSnapshots(file: string, update: boolean, vitestAlias: boolean) {
  const path = resolve(dirname(file), '__snapshots__', `${basename(file)}.snap`);
  let original = '';

  try {
    original = await readFile(path, 'utf8');
  } catch (error) {
    if (!isMissingFileError(error)) {
      throw error;
    }
  }

  const legacy = original.startsWith('// Vitest Snapshot ');

  if (legacy && !vitestAlias && !update) {
    throw new Error(`Legacy snapshot file ${path}; run with --update to regenerate it`);
  }

  const entries: unknown = original && !legacy ? JSON.parse(original) : {};

  if (
    !entries ||
    typeof entries !== 'object' ||
    Array.isArray(entries) ||
    Object.values(entries).some((value) => typeof value !== 'string')
  ) {
    throw new Error(`Invalid custom-test-runner snapshot file: ${path}`);
  }

  state = {
    file,
    path,
    update,
    vitestAlias,
    legacy: legacy && vitestAlias,
    dirty: false,
    values: legacy && vitestAlias ? await parseLegacySnapshots(original, path) : new Map(Object.entries(entries)),
    original,
    counters: new Map(),
    inline: [],
    files: new Map(),
  };
  serializers.length = 0;
}

/** Returns the active snapshot state and test context, or throws outside a running test. */
function getSnapshotContext() {
  const test = assertions.getStore();

  if (!state || !test) {
    throw new Error('Snapshots must be asserted inside a running test');
  }

  return { state, test };
}

/**
 * Formats a value with registered serializers and the configured compatibility options.
 * @param value Value being processed.
 * @returns The value returned by this function (string).
 */
function printSnapshotValue(value: unknown) {
  return format(value, {
    ...(state?.vitestAlias && { escapeRegex: true, escapeString: false, printFunctionName: false }),
    plugins: [
      ...serializers,
      plugins.ReactTestComponent,
      plugins.ReactElement,
      plugins.DOMElement,
      plugins.DOMCollection,
    ],
    printBasicPrototype: false,
  });
}

/**
 * Adds a serializer before the built-in snapshot serializers.
 * @param plugin Serializer or plugin to register.
 * @returns The value returned by this function (void).
 */
export function addSnapshotSerializer(plugin: Plugin) {
  serializers.unshift(plugin);
}

/**
 * Creates a snapshot matcher result for serialized actual and expected values.
 * @param actual Received value being checked.
 * @param expected Expected value used for comparison.
 * @param label Name included in user-facing diagnostics.
 * @returns The value returned by this function ({ pass: boolean; message: () => string; }).
 */
function createSnapshotResult(actual: string, expected: string | undefined, label: string) {
  return {
    pass: expected === actual,
    message: () =>
      expected === undefined
        ? `Missing snapshot (${label}); run with --update to write it.\nReceived:\n${actual}`
        : `Snapshot ${label} ${expected === actual ? 'unexpectedly matched' : 'mismatched'}.\nExpected:\n${expected}\nReceived:\n${actual}`,
  };
}

/**
 * Compares a value with its named snapshot and records updates when enabled.
 * @param value Value being processed.
 * @param hint Optional label hint for the snapshot.
 * @param negate Whether to invert the matcher result.
 * @returns The value returned by this function ({ pass: boolean; message: () => string; }).
 */
function snapshot(value: unknown, hint?: string, negate?: boolean) {
  const { state, test } = getSnapshotContext();
  const label = hint ? `${test.name}${state.legacy ? ' > ' : ': '}${hint}` : test.name;
  const count = (state.counters.get(label) ?? 0) + 1;

  state.counters.set(label, count);
  const key = `${label} ${count}`;
  const actual = printSnapshotValue(value);

  if (state.update && !negate && state.values.get(key) !== actual) {
    state.values.set(key, actual);
    state.dirty = true;
  }

  return createSnapshotResult(actual, state.values.get(key), key);
}

/**
 * Saves state needed to roll back snapshot updates from a failed retry attempt.
 * @returns The (() => void) | undefined produced by snapshotCheckpoint.
 */
export function snapshotCheckpoint(): (() => void) | undefined {
  const previous = state;

  if (!previous) {
    return;
  }

  const counters = new Map(previous.counters);
  const values = previous.update ? new Map(previous.values) : previous.values;
  const files = previous.update ? new Map(previous.files) : previous.files;
  const { dirty } = previous;
  const inlineLength = previous.inline.length;

  return () => {
    previous.counters = counters;
    previous.values = values;
    previous.files = files;
    previous.dirty = dirty;
    previous.inline.length = inlineLength;
  };
}

/**
 * Compares or queues an inline snapshot edit at the current matcher call site.
 * @param value Value being processed.
 * @param expected Expected value used for comparison.
 * @param method Snapshot assertion method name.
 * @param negate Whether to invert the matcher result.
 * @returns The value returned by this function ({ pass: boolean; message: () => string; }).
 */
function inline(value: unknown, expected: string | undefined, method: string, negate: boolean) {
  const { state } = getSnapshotContext();
  const actual = printSnapshotValue(value);
  const trimmed = expected?.includes('\n')
    ? expected
        .trim()
        .split('\n')
        .map((line, index) => {
          const indent = expected.match(/^\n([ \t]+)/)?.[1];

          return index && indent && line.startsWith(indent) ? line.slice(indent.length) : line;
        })
        .join('\n')
    : expected;

  if (!state.update || negate || actual === trimmed) {
    return createSnapshotResult(actual, trimmed, method);
  }

  for (const line of new Error().stack?.split('\n') ?? []) {
    const frame = line.match(/(?:\(|at )((?:file:\/\/|\/|[A-Za-z]:[\\/]).+?):(\d+):(\d+)\)?$/);

    if (!frame) {
      continue;
    }

    const file = frame[1].startsWith('file://') ? fileURLToPath(frame[1]) : frame[1];

    if (resolve(file) !== state.file) {
      continue;
    }

    state.inline.push({ line: Number(frame[2]), column: Number(frame[3]), method, value: actual });

    return createSnapshotResult(actual, actual, method);
  }

  throw new Error(`Cannot locate ${method} in ${state.file}`);
}

/**
 * Replaces matched snapshot properties with expected asymmetric matcher values.
 * @param context Assertion, VM, or runtime context used by the operation.
 * @param actual Received value being checked.
 * @param properties Expected object properties to compare or merge.
 * @returns The value returned by this function (unknown).
 */
function applyProperties(context: MatcherContext, actual: unknown, properties: object) {
  /**
   * Validates expected snapshot properties and returns a copy with matcher values merged in.
   * @param value Value being processed.
   * @param expectedProperties Properties expected on the received object.
   * @param seen Weak map used to preserve object cycles while copying.
   * @returns The unknown produced by mergeProperties.
   */
  function mergeProperties(value: unknown, expectedProperties: object, seen: WeakMap<object, unknown>): unknown {
    if (
      expectedProperties &&
      'asymmetricMatch' in expectedProperties &&
      typeof expectedProperties.asymmetricMatch === 'function'
    ) {
      if (!expectedProperties.asymmetricMatch(value)) {
        throw new Error('Snapshot properties did not match received value');
      }

      return expectedProperties;
    }
    if (!value || typeof value !== 'object') {
      throw new Error('Snapshot properties require an object value');
    }
    if (seen.has(value)) {
      return seen.get(value);
    }

    const copy = Array.isArray(value) ? [...value] : { ...value };

    seen.set(value, copy);

    for (const [key, expected] of Object.entries(expectedProperties)) {
      const received = Reflect.get(value, key);

      if (expected && typeof expected === 'object') {
        Reflect.set(copy, key, mergeProperties(received, expected, seen));
      } else if (!Reflect.has(value, key) || !context.equals(expected, received)) {
        throw new Error(`Snapshot property '${key}' did not match received value`);
      }
    }

    return copy;
  }

  return mergeProperties(actual, properties, new WeakMap());
}

/**
 * Returns the thrown value used for thrown-error snapshot matching.
 * @param context Assertion, VM, or runtime context used by the operation.
 * @param value Value being processed.
 * @returns The value returned by this function (unknown).
 */
function thrown(context: MatcherContext, value: unknown) {
  /**
   * snapshot error.
   * @param error Thrown value or error being handled.
   * @returns The value produced by this function.
   */
  const snapshotError = (error: unknown) => (!state?.vitestAlias && error instanceof Error ? error.message : error);

  if (context.promise === 'rejects') {
    return snapshotError(value);
  }
  if (typeof value !== 'function') {
    throw new TypeError('Expected a function or rejected promise');
  }

  try {
    value();
  } catch (error) {
    return snapshotError(error);
  }

  throw new Error('Expected the function to throw before matching a snapshot');
}

export const snapshotMatchers = {
  /**
   * Matches the received value against a named external snapshot.
   * @param this Receiver value used as the function context.
   * @param value Value being processed.
   * @param properties Expected object properties to compare or merge.
   * @param hint Optional label hint for the snapshot.
   * @returns The value returned by this function ({ pass: boolean; message: () => string; }).
   */
  toMatchSnapshot(this: MatcherContext, value: unknown, properties?: object | string, hint?: string) {
    if (properties && typeof properties === 'object') {
      value = applyProperties(this, value, properties);
    }

    return snapshot(value, typeof properties === 'string' ? properties : hint, this.isNot);
  },
  /**
   * Matches the received value against an inline snapshot string.
   * @param this Receiver value used as the function context.
   * @param value Value being processed.
   * @param properties Expected object properties to compare or merge.
   * @param expected Expected value used for comparison.
   * @returns The value returned by this function ({ pass: boolean; message: () => string; }).
   */
  toMatchInlineSnapshot(this: MatcherContext, value: unknown, properties?: object | string, expected?: string) {
    if (properties && typeof properties === 'object') {
      value = applyProperties(this, value, properties);
    }

    return inline(
      value,
      typeof properties === 'string' ? properties : expected,
      'toMatchInlineSnapshot',
      this.isNot ?? false,
    );
  },
  /**
   * Matches a thrown error or rejection against an external snapshot.
   * @param this Receiver value used as the function context.
   * @param value Value being processed.
   * @param hint Optional label hint for the snapshot.
   * @returns The value returned by this function ({ pass: boolean; message: () => string; }).
   */
  toThrowErrorMatchingSnapshot(this: MatcherContext, value: unknown, hint?: string) {
    return snapshot(thrown(this, value), hint, this.isNot);
  },
  /**
   * Matches a thrown error or rejection against an inline snapshot.
   * @param this Receiver value used as the function context.
   * @param value Value being processed.
   * @param expected Expected value used for comparison.
   * @returns The value returned by this function ({ pass: boolean; message: () => string; }).
   */
  toThrowErrorMatchingInlineSnapshot(this: MatcherContext, value: unknown, expected?: string) {
    return inline(thrown(this, value), expected, 'toThrowErrorMatchingInlineSnapshot', this.isNot ?? false);
  },
  /**
   * Matches or updates a snapshot stored in a separate file.
   * @param this Receiver value used as the function context.
   * @param value Value being processed.
   * @param path Filesystem path to inspect or load.
   * @returns The value returned by this function ({ pass: boolean; message: () => string; }).
   */
  toMatchFileSnapshot(this: MatcherContext, value: unknown, path: string) {
    const { state } = getSnapshotContext();
    const file = resolve(dirname(state.file), path);
    const actual = typeof value === 'string' ? value : printSnapshotValue(value);

    if (state.update && !this.isNot) {
      const pending = state.files.get(file);

      if (pending !== undefined && pending !== actual) {
        throw new Error(`Conflicting file snapshot updates: ${file}`);
      }

      state.files.set(file, actual);

      return createSnapshotResult(actual, actual, path);
    }

    let expected: string | undefined;

    try {
      expected = readFileSync(file, 'utf8');
    } catch (error) {
      if (!isMissingFileError(error)) {
        throw error;
      }
    }

    return createSnapshotResult(actual, expected, path);
  },
};

/** Writes changed external, inline, and file snapshots to disk. */
export async function saveSnapshots() {
  if (!state?.update) {
    return;
  }
  if (state.inline.length) {
    await updateInline(state);
  }
  if (state.dirty) {
    const content = state.legacy
      ? `// Vitest Snapshot v1, https://vitest.dev/guide/snapshot.html\n\n${[...state.values]
          .map(
            ([key, value]) =>
              `exports[${JSON.stringify(key)}] = ${JSON.stringify(value.includes('\n') ? `\n${value}\n` : value)};\n`,
          )
          .join('\n')}`
      : `${JSON.stringify(Object.fromEntries(state.values), null, 2)}\n`;

    if (state.original !== content) {
      await mkdir(dirname(state.path), { recursive: true });
      await writeFile(state.path, content);
    }
  }

  for (const [file, value] of state.files) {
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, value);
  }
}
