import {
  type FetchResult,
  type ModuleEvaluator,
  type ModuleRunnerTransport,
  ESModulesEvaluator,
  ModuleRunner,
  createNodeImportMeta,
  ssrDynamicImportKey,
  ssrExportAllKey,
  ssrExportNameKey,
  ssrImportMetaKey,
  ssrImportKey,
  ssrModuleExportsKey,
} from 'vite/module-runner';
import type { ResolveMessage } from '../runtime/protocol.js';
import { resolveKey } from './resolve-key.js';
import { writeSync } from 'node:fs';
import { builtinModules, createRequire } from 'node:module';
import { dirname, resolve as resolvePath } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createCommonJsMocks } from './commonjs-mocks.js';
import { createManualMockFinder } from './manual-mocks.js';
import { attachModuleMocks, automock, type MockEntry } from '../vi/api.js';

type Module = Record<string, unknown>;
type Resolve = (id: string, importer: string) => Promise<string>;
type DynamicImport = (id: string) => Promise<Module>;

const AsyncFunction: FunctionConstructor = Object.getPrototypeOf(async () => {}).constructor;
const parameters = [
  ssrImportKey,
  ssrDynamicImportKey,
  ssrModuleExportsKey,
  ssrExportAllKey,
  ssrExportNameKey,
  ssrImportMetaKey,
];
// Vite's module wrapper also passes `require`: transformed JSX in a file without ESM syntax calls it.
const requireDeclaration = /\b(?:const|let|var|function|class)\s+require\b/;
const signature = parameters.join(',');

/**
 * Creates the worker's Vite module runner with mock-aware import and file lifecycle handling.
 * @param root Project root directory used for resolving files.
 * @param request Callback used to request module information from the parent.
 * @param compile Compiler that turns module source into an executable function.
 * @returns The value returned by this function ({ begin(): void; end(): void; importEntry(path: string, refresh: boolean): Promise<void>; close(): Promise<void>; }).
 */
export function createModuleLoader(
  root: string,
  request: (
    message:
      | Omit<ResolveMessage, 'sequence'>
      | {
          kind: 'fetch';
          id: string;
          importer?: string;
          options?: unknown;
        },
  ) => Promise<FetchResult | string>,
  compile?: (id: string, code: string, signature: string) => (...args: unknown[]) => Promise<void>,
) {
  const defaultEvaluator = new ESModulesEvaluator();
  const require = createRequire(import.meta.url);
  const findMock = createManualMockFinder();
  const commonjs = createCommonJsMocks(root, findMock);
  const dynamicImportsByModule = new Map<string, DynamicImport>();
  // createRequire costs more than a small module's evaluation. Files re-evaluate shared modules with the same
  // importer path, so the require function for a path is reused.
  const requireByFile = new Map<string, ReturnType<typeof createRequire>>();
  /**
   * get require for file.
   * @param file Test or configuration file path being processed.
   * @returns The value produced by this function.
   */
  const getRequireForFile = (file: string) => {
    let cachedRequire = requireByFile.get(file);

    if (!cachedRequire) {
      requireByFile.set(file, (cachedRequire = createRequire(file)));
    }

    return cachedRequire;
  };
  const mockRegistry = new Map<string, MockEntry>();
  const manualMockPaths = new WeakMap<MockEntry, string>();
  const resolutionCache = new Map<string, Promise<string>>();
  const pendingMockOperations: (() => Promise<void>)[] = [];
  let mockFlushInProgress: Promise<void> | undefined;
  let mockedInFile = false;
  let baselineModuleIds = new Set<string>();
  /**
   * normalize module id.
   * @param id Module identifier or specifier being processed.
   * @returns The value produced by this function.
   */
  const normalizeModuleId = (id: string) => (id.startsWith('file://') ? fileURLToPath(id) : id);
  /**
   * resolve.
   * @param id Module identifier or specifier being processed.
   * @param from Source module or path.
   * @returns The value produced by this function.
   */
  const resolve: Resolve = (id, from) => {
    const importer = normalizeModuleId(from);
    const key = resolveKey(id, importer);
    let resolution = resolutionCache.get(key);

    if (!resolution) {
      resolution = request({ kind: 'resolve', id, importer }).then((path) => {
        if (typeof path !== 'string') {
          throw new Error(`Unexpected resolution for ${id}`);
        }

        return normalizeModuleId(path);
      });
      resolutionCache.set(key, resolution);
    }

    return resolution;
  };

  /** Applies queued mock registration changes before an import observes the registry. */
  async function flushMockOperations() {
    if (mockFlushInProgress) {
      await mockFlushInProgress;
    }
    if (!pendingMockOperations.length) {
      return;
    }

    mockFlushInProgress = (async () => {
      while (pendingMockOperations.length) {
        await pendingMockOperations.shift()?.();
      }
    })();

    try {
      await mockFlushInProgress;
    } finally {
      mockFlushInProgress = undefined;
    }
  }

  /**
   * Imports an unmocked module from the active Vite module context.
   * @param id Module identifier or specifier being processed.
   * @param importer Module that requested the import or resolution.
   * @returns The Promise<T> produced by importOriginalModule.
   */
  function importOriginalModule<T>(id: string, importer: string): Promise<T> {
    const dynamicImport = dynamicImportsByModule.get(normalizeModuleId(importer));

    if (!dynamicImport) {
      throw new Error(`No module context for ${importer}`);
    }

    return dynamicImport(id) as Promise<T>;
  }

  /**
   * Lazily evaluates a factory, manual mock, or generated automock entry.
   * @param entry Suite or test entry being processed.
   * @param load Function that loads the original module.
   * @returns The value returned by this function (Promise<any>).
   */
  function evaluateMock(entry: MockEntry, load: () => Promise<Module>) {
    return (entry.result ??= Promise.resolve().then(async () => {
      if (entry.factory) {
        return entry.factory(load);
      }

      const manual = manualMockPaths.get(entry);

      if (manual) {
        return runner.import(manual);
      }

      return automock(await load(), entry.spy ?? false);
    }));
  }

  /**
   * Stores an ESM mock and resolves its manual mock file when applicable.
   * @param id Module identifier or specifier being processed.
   * @param key Property or lookup key to inspect.
   * @param entry Suite or test entry being processed.
   * @returns The value returned by this function (void).
   */
  function registerEsmMock(id: string, key: string, entry: MockEntry) {
    if (!entry.factory && !entry.spy) {
      const manual = findMock(root, id, key);

      if (manual) {
        manualMockPaths.set(entry, manual);
      }
    }

    mockRegistry.set(key, entry);
  }

  // Vitest accepts a mock for a path that does not exist, so an unresolved path keys by its own location.
  /**
   * Resolves a mock key, falling back to the importer's path for relative missing modules.
   * @param id Module identifier or specifier being processed.
   * @param importer Module that requested the import or resolution.
   * @returns The Promise<string> produced by resolveMockKey.
   */
  async function resolveMockKey(id: string, importer: string): Promise<string> {
    try {
      return await resolve(id, importer);
    } catch (error) {
      if (!id.startsWith('.')) {
        throw error;
      }

      return resolvePath(dirname(normalizeModuleId(importer)), id);
    }
  }

  /**
   * Imports a registered mock when present, otherwise invokes the real import callback.
   * @param id Module identifier or specifier being processed.
   * @param importer Module that requested the import or resolution.
   * @param real Function or module loader that provides the unmocked implementation.
   * @returns The value returned by this function (Promise<T>).
   */
  async function importWithMocks<T>(id: string, importer: string, real: () => Promise<T>) {
    if (pendingMockOperations.length || mockFlushInProgress) {
      await flushMockOperations();
    }
    if (!mockRegistry.size || id === 'custom-test-runner') {
      return real();
    }

    const entry = mockRegistry.get(await resolveMockKey(id, importer));

    if (!entry) {
      return real();
    }

    const mock = await evaluateMock(entry, () => real() as Promise<Module>);

    if (typeof mock !== 'object' || mock === null) {
      throw new TypeError(`Mock for ${id} must return an object`);
    }

    return mock as T;
  }

  /**
   * clear evaluation.
   * @param module Module object, exports, or module value being processed.
   * @returns The value produced by this function.
   */
  const clearEvaluation = (module: {
    promise?: unknown;
    exports?: unknown;
    evaluated: boolean;
    imports: Set<unknown>;
    importers: Set<unknown>;
  }) => {
    module.promise = undefined;
    module.exports = undefined;
    module.evaluated = false;
    module.imports.clear();
    module.importers.clear();
  };

  // EXPERIMENT (CTR_WORKER_STATS=1): module evaluations and compiled code size per worker, printed on exit.
  const evalStats = process.env.CTR_WORKER_STATS ? { evals: 0, bytes: 0, ids: new Map<string, number>() } : undefined;

  const evaluator: ModuleEvaluator = {
    startOffset: defaultEvaluator.startOffset,
    /**
     * run external module.
     * @param file Test or configuration file path being processed.
     * @returns Returns a value of type Promise<any>.
     */
    runExternalModule: (file) => import(file),
    /**
     * run inlined module.
     * @param context Assertion, VM, or runtime context used by the operation.
     * @param code Source code being compiled or transformed.
     * @param module Module object, exports, or module value being processed.
     * @returns The value returned by this function (Promise<void>).
     */
    async runInlinedModule(context, code, module) {
      if (evalStats) {
        evalStats.evals++;
        evalStats.bytes += code.length;
        evalStats.ids.set(module.id, (evalStats.ids.get(module.id) ?? 0) + 1);
      }
      const staticImport = context[ssrImportKey];
      const dynamicImport = context[ssrDynamicImportKey];
      const importer = module.file || module.id;

      dynamicImportsByModule.set(normalizeModuleId(importer), dynamicImport);
      // Vite's default evaluator seals the namespace, which prevents spying on live exports.
      // A module that declares its own `require` keeps it; the wrapper's parameter would clash with it.
      // The literal check is a cheap precondition: the regex can only match when the source contains `require`.
      const withRequire = !code.includes('require') || !requireDeclaration.test(code);
      const execute = compile
        ? compile(module.id, code, withRequire ? `${signature},require` : signature)
        : new AsyncFunction(...parameters, ...(withRequire ? ['require'] : []), `"use strict";\n${code}`);

      await execute(
        (id: string, metadata: Parameters<typeof staticImport>[1]) =>
          pendingMockOperations.length || mockFlushInProgress || mockRegistry.size
            ? importWithMocks(id, importer, () => staticImport(id, metadata))
            : staticImport(id, metadata),
        (id: string, options: Parameters<typeof dynamicImport>[1]) =>
          pendingMockOperations.length || mockFlushInProgress || mockRegistry.size
            ? importWithMocks(id, importer, () => dynamicImport(id, options))
            : dynamicImport(id, options),
        context[ssrModuleExportsKey],
        context[ssrExportAllKey],
        context[ssrExportNameKey],
        context[ssrImportMetaKey],
        ...(withRequire
          ? [getRequireForFile(normalizeModuleId(importer.startsWith('\0') ? import.meta.url : importer))]
          : []),
      );
    },
  };
  const transport: ModuleRunnerTransport = {
    /**
     * invoke.
     * @param payload Message payload to send or process.
     * @returns The value returned by this function (Promise<{ result: (string | { type: string; source: string; flags: string; })[]; } | { result: string | FetchResult; }>).
     */
    async invoke(payload) {
      if (payload.type !== 'custom' || payload.event !== 'vite:invoke') {
        throw new Error('Unexpected Vite transport payload');
      }

      const { name, data } = payload.data;

      if (name === 'getBuiltins') {
        return { result: [...builtinModules, { type: 'RegExp', source: '^node:', flags: '' }] };
      }
      if (name === 'fetchModule') {
        const [id, importer, options] = data;

        return { result: await request({ kind: 'fetch', id, importer, options }) };
      }

      throw new Error(`Unknown Vite transport method: ${name}`);
    },
  };
  const runner = new ModuleRunner({ transport, hmr: false, createImportMeta: createNodeImportMeta }, evaluator);

  attachModuleMocks({
    /**
     * register.
     * @param id Module identifier or specifier being processed.
     * @param importer Module that requested the import or resolution.
     * @param entry Suite or test entry being processed.
     * @returns The value returned by this function (void).
     */
    register(id, importer, entry) {
      mockedInFile = true;
      commonjs.register(id, normalizeModuleId(importer), entry);
      pendingMockOperations.push(async () => {
        const key = await resolveMockKey(id, importer);

        if (entry) {
          registerEsmMock(id, key, entry);
        } else {
          mockRegistry.delete(key);
        }
      });
    },
    actual: importOriginalModule,
    /**
     * require actual.
     * @param id Module identifier or specifier being processed.
     * @param importer Module that requested the import or resolution.
     * @returns The value returned by this function (unknown).
     */
    requireActual(id, importer) {
      return commonjs.actual(id, normalizeModuleId(importer));
    },
    /**
     * mocked.
     * @param id Module identifier or specifier being processed.
     * @param importer Module that requested the import or resolution.
     * @returns The Promise<T> produced by mocked.
     */
    async mocked<T>(id: string, importer: string): Promise<T> {
      await flushMockOperations();
      const key = await resolveMockKey(id, importer);
      const entry = mockRegistry.get(key) ?? {};

      registerEsmMock(id, key, entry);

      return evaluateMock(entry, () => importOriginalModule<Module>(id, importer)) as Promise<T>;
    },
    reset() {
      // Reset evaluation state without discarding Vite's transforms and source maps.
      // forEach on a Map does not allocate an iterator object per reset, and clearEvaluation is created once.
      runner.evaluatedModules.idToModuleMap.forEach(clearEvaluation);
    },
  });

  return {
    /**
     * Marks the start of a test file so its mocks can be told apart from earlier files.
     * @returns Nothing.
     */
    begin() {
      mockedInFile = false;
      baselineModuleIds = new Set(runner.evaluatedModules.idToModuleMap.keys());
    },
    /**
     * Ends a test file in a reused worker. Mock registrations do not outlive the file, and modules
     * first evaluated while the file mocked something are evicted so the next file gets real modules.
     * Modules loaded before the file, and files that mock nothing, keep their shared state.
     * @returns Nothing.
     */
    end() {
      if (!mockedInFile) {
        return;
      }

      for (const [id, module] of runner.evaluatedModules.idToModuleMap) {
        if (!baselineModuleIds.has(id)) {
          runner.evaluatedModules.invalidateModule(module);
        }
      }
      mockRegistry.clear();
      pendingMockOperations.length = 0;
      commonjs.reset();
      mockedInFile = false;
    },
    /**
     * import entry.
     * @param path Filesystem path to inspect or load.
     * @param refresh Whether the cached value should be refreshed.
     * @returns The value returned by this function (Promise<void>).
     */
    async importEntry(path: string, refresh: boolean) {
      if (refresh) {
        if (/\.(?:cjs|cts)$/.test(path)) {
          const entry = require.resolve(path);

          delete require.cache[entry];
          require(entry);

          return;
        }

        for (const module of runner.evaluatedModules.getModulesByFile(normalizeModuleId(path)) ?? []) {
          runner.evaluatedModules.invalidateModule(module);
        }
      }

      await runner.import(path);
    },
    async close() {
      if (evalStats) {
        writeSync(
          2,
          `[ctr-eval-stats] evals=${evalStats.evals} uniqueIds=${evalStats.ids.size} bytes=${evalStats.bytes} top=${JSON.stringify([...evalStats.ids].sort((a, b) => b[1] - a[1]).slice(0, 6))}\n`,
        );
      }
      commonjs.close();
      await runner.close();
    },
  };
}
