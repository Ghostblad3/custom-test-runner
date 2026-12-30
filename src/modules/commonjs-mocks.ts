import { type MockEntry, automock } from '../vi/api.js';
import { randomUUID } from 'node:crypto';
import { createRequire, isBuiltin, registerHooks } from 'node:module';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { types } from 'node:util';

const factoryKey = 'custom-test-runner.require-mock';
const factorySymbol = Symbol.for(factoryKey);
export const virtualModules = Symbol.for('custom-test-runner.require-modules');
const runtime = createRequire(import.meta.url);

/**
 * Converts a resolved path or builtin specifier to its canonical URL.
 * @param id Module identifier or specifier being processed.
 * @returns The value returned by this function (string).
 */
function toModuleUrl(id: string) {
  return isBuiltin(id) ? `node:${id.replace(/^node:/, '')}` : pathToFileURL(id).href;
}

interface Rule {
  path: string;
  id: string;
  original: string;
  entry: MockEntry;
  registration: string;
}

/**
 * Creates CommonJS mock registration, resolution, and lifecycle operations for a worker.
 * @param root Project root directory used for resolving files.
 * @param findManualMock Resolver used to locate a manual mock.
 * @returns The value returned by this function ({ register(id: string, importer: string, entry?: MockEntry): void; actual: (id: string, importer: string) => unknown; reset(): void; close(): void; }).
 */
export function createCommonJsMocks(
  root: string,
  findManualMock: (root: string, id: string, actual: string, native?: boolean) => string | undefined,
) {
  const rules = new Map<string, Rule>();
  const virtual = new Map<string, Rule>();
  const bypass = new Set<string>();
  let hook: ReturnType<typeof registerHooks> | undefined;
  let namespace: string | undefined;
  let next = 0;
  let resolving = false;

  // Specifiers are resolved again for every vi.mock call, and test setup files repeat the same calls in every file a
  // worker runs. Node's resolver (package.json reads, exports matching, stats) dominated that cost, so memoize it per importer.
  const resolvedPaths = new Map<string, string>();
  const unresolvedPaths = new Map<string, unknown>();

  /**
   * Resolves a module from its importer, caching successful paths and supported misses.
   * @param importer Module that requested the import or resolution.
   * @param id Module identifier or specifier being processed.
   * @returns The value returned by this function (string).
   */
  function resolveOriginalPath(importer: string, id: string) {
    // Node resolves from the importer's directory, so files in one directory share cache entries.
    const directory = dirname(importer.startsWith('file:') ? fileURLToPath(importer) : importer);
    const key = `${directory}\0${id}`;
    const cached = resolvedPaths.get(key);

    if (cached !== undefined) {
      return cached;
    }

    const failure = unresolvedPaths.get(key);

    if (failure !== undefined) {
      throw failure;
    }

    resolving = true;

    try {
      const path = createRequire(importer).resolve(id);

      resolvedPaths.set(key, path);
      return path;
    } catch (error) {
      // Failed lookups are as costly as successful ones (Node's resolver rereads package.json and stats each path) and
      // register() retries the same unresolvable mock in every file. Cache only the misses register() treats as
      // "not a CommonJS module".
      if (
        types.isNativeError(error) &&
        'code' in error &&
        (error.code === 'MODULE_NOT_FOUND' || error.code === 'ERR_PACKAGE_PATH_NOT_EXPORTED')
      ) {
        unresolvedPaths.set(key, error);
      }
      throw error;
    } finally {
      resolving = false;
    }
  }

  /**
   * Loads the real module while temporarily bypassing any registered mock.
   * @param id Module identifier or specifier being processed.
   * @param importer Module that requested the import or resolution.
   * @returns The unknown produced by loadActualModule.
   */
  function loadActualModule(id: string, importer: string): unknown {
    const require = createRequire(importer);
    const path = resolveOriginalPath(importer, id);
    const url = toModuleUrl(path);
    const rule = rules.get(url);

    if (!rule) {
      return require(path);
    }

    const cached = runtime.cache[rule.path];

    delete runtime.cache[rule.path];
    bypass.add(url);

    try {
      return require(path);
    } finally {
      bypass.delete(url);
      delete runtime.cache[path];

      if (cached) {
        runtime.cache[rule.path] = cached;
      }
    }
  }

  /**
   * Evaluates a registered factory, manual mock, or generated automock.
   * @param url Module URL used for lookup or evaluation.
   * @returns The value returned by this function (any).
   */
  function evaluateMock(url: string) {
    const rule = virtual.get(url);

    if (!rule) {
      throw new Error(`Unknown CommonJS mock: ${url}`);
    }

    const { entry, original, registration } = rule;
    const loadOriginal = () => loadActualModule(original, registration);

    if (entry.factory) {
      const result = entry.factory(() => {
        throw new Error('Use vi.requireActual() inside a CommonJS mock factory');
      });

      if (types.isPromise(result)) {
        // The factory is rejected synchronously below, so consume any later rejection from its returned promise.
        void result.catch(() => {});

        throw new TypeError('CommonJS mock factories must be synchronous; use import() for async factories');
      }

      return result;
    }

    const manual = !entry.spy && findManualMock(root, rule.id, original, true);

    return manual ? createRequire(registration)(manual) : automock(loadOriginal(), entry.spy ?? false);
  }

  /**
   * Installs Node module hooks once for this worker's registered mock rules.
   * @returns Nothing.
   */
  function installRequireHook() {
    if (hook) {
      return;
    }

    Object.defineProperty(globalThis, factorySymbol, { configurable: true, value: evaluateMock });
    Object.defineProperty(globalThis, virtualModules, {
      configurable: true,
      /**
       * value.
       * @param url Module URL used for lookup or evaluation.
       * @returns Returns a value of type (() => any) | undefined.
       */
      value: (url: string) => (virtual.has(url) ? () => evaluateMock(url) : undefined),
    });
    hook = registerHooks({
      /**
       * Redirects a resolved CommonJS module to its registered mock.
       * @param specifier Module specifier to resolve or import.
       * @param context Assertion, VM, or runtime context used by the operation.
       * @param nextResolve Next Node loader hook for resolving a module.
       * @returns The value returned by this function (import("module").ResolveFnOutput).
       */
      resolve(specifier, context, nextResolve) {
        const resolved = nextResolve(specifier, context);

        if (resolving || !context.conditions.includes('require') || bypass.has(resolved.url)) {
          return resolved;
        }

        const rule = rules.get(resolved.url);

        if (!rule) {
          return resolved;
        }

        return { url: pathToFileURL(rule.path).href, format: 'commonjs', shortCircuit: true };
      },
      /**
       * Supplies virtual CommonJS source that evaluates the selected mock.
       * @param url Module URL used for lookup or evaluation.
       * @param context Assertion, VM, or runtime context used by the operation.
       * @param nextLoad Next Node loader hook for loading a module.
       * @returns The value returned by this function (import("module").LoadFnOutput).
       */
      load(url, context, nextLoad) {
        if (!virtual.has(url)) {
          return nextLoad(url, context);
        }

        return {
          format: 'commonjs',
          shortCircuit: true,
          source: `module.exports = globalThis[Symbol.for(${JSON.stringify(factoryKey)})](${JSON.stringify(url)})`,
        };
      },
    });
  }

  return {
    /**
     * Registers or removes the CommonJS mock associated with a module ID.
     * @param id Module identifier or specifier being processed.
     * @param importer Module that requested the import or resolution.
     * @param entry Suite or test entry being processed.
     * @returns The value returned by this function (void).
     */
    register(id: string, importer: string, entry?: MockEntry) {
      let original: string;

      try {
        original = resolveOriginalPath(importer, id);
      } catch (error) {
        // Vite can resolve inputs (such as aliases) that Node's require() cannot.
        // A subpath the package does not export for require() is still reachable as an ES module.
        if (
          types.isNativeError(error) &&
          'code' in error &&
          (error.code === 'MODULE_NOT_FOUND' || error.code === 'ERR_PACKAGE_PATH_NOT_EXPORTED')
        ) {
          return;
        }

        throw error;
      }

      const url = toModuleUrl(original);
      const previous = rules.get(url);

      if (previous) {
        delete runtime.cache[previous.path];
        virtual.delete(pathToFileURL(previous.path).href);
        rules.delete(url);
      }
      if (!entry) {
        return;
      }
      if (url.startsWith('file://')) {
        delete runtime.cache[fileURLToPath(url)];
      }

      namespace ??= randomUUID();
      const path = resolve(root, `.custom-test-runner-mock-${namespace}-${++next}.cjs`);
      const rule = { path, id, original, registration: importer, entry };

      rules.set(url, rule);
      virtual.set(pathToFileURL(path).href, rule);
      installRequireHook();
    },
    actual: loadActualModule,
    /**
     * Clears registered rules and their cached mock modules.
     * @returns Nothing.
     */
    reset() {
      for (const rule of rules.values()) {
        delete runtime.cache[rule.path];
        delete runtime.cache[rule.original];
      }
      rules.clear();
      virtual.clear();
    },
    /**
     * Removes the Node hook and clears the worker's mock module cache.
     * @returns Nothing.
     */
    close() {
      for (const rule of rules.values()) {
        delete runtime.cache[rule.path];
      }

      hook?.deregister();

      if (hook) {
        Reflect.deleteProperty(globalThis, factorySymbol);
        Reflect.deleteProperty(globalThis, virtualModules);
      }
    },
  };
}
