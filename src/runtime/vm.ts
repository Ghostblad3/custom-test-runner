import type { createRuntime } from './file-runtime.js';
import type { WorkerOptions } from './protocol.js';
import { readFileSync } from 'node:fs';
import { Module as CommonJsModule, createRequire, isBuiltin } from 'node:module';
import { dirname, extname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { types } from 'node:util';
import { constants, createContext, Script, SyntheticModule, type Module } from 'node:vm';
import * as environment from './environment.js';
import { virtualModules } from '../modules/commonjs-mocks.js';
import { compileModule } from './vm-compiler.js';
import { compileCommonJsScript, dynamicImportScope, isEsmFile } from './vm-commonjs.js';
import * as vite from 'vite/module-runner';

type Namespace = Record<string, unknown>;

interface EsmEntry {
  namespace: Namespace;
  // `started` once the body runs and defines its exports; before that a partial namespace is empty.
  started: boolean;
  evaluating: boolean;
  evaluation?: Promise<void>;
}

const runtime = new URL('./file-runtime.js', import.meta.url).href;
const api = new URL('../index.js', import.meta.url).href;
const dom = new URL('./environment.js', import.meta.url).href;
const viteRunner = import.meta.resolve('vite/module-runner');
const rolldownUtils = import.meta.resolve('rolldown/utils');
const hostRequire = createRequire(import.meta.url);
// Vite's SSR wrapper: the transformed module calls these names, which the registry supplies.
const signature = [
  vite.ssrImportKey,
  vite.ssrDynamicImportKey,
  vite.ssrModuleExportsKey,
  vite.ssrExportAllKey,
  vite.ssrExportNameKey,
  vite.ssrImportMetaKey,
].join(',');

/**
 * Copies an object's enumerable values into an ESM-shaped namespace.
 * @param value Value being processed.
 * @param defaultExport Value to expose as the default export.
 * @returns The Namespace produced by createNamespace.
 */
function createNamespace(value: unknown, defaultExport: unknown = value): Namespace {
  const namespace: Namespace = Object.create(null);

  for (const key of Object.keys(Object(value))) {
    namespace[key] = Reflect.get(Object(value), key);
  }

  namespace.default = defaultExport;

  return namespace;
}

/**
 * Adds live named exports from a source namespace without replacing existing exports.
 * @param target Destination object or runtime target to update.
 * @param source Source text or object to transform.
 * @returns The value returned by this function (void).
 */
function copyNamedExports(target: Namespace, source: Namespace) {
  for (const key of Object.keys(source)) {
    if (key === 'default' || key in target) {
      continue;
    }

    Object.defineProperty(target, key, { enumerable: true, configurable: true, get: () => source[key] });
  }
}

/**
 * Creates the module registry, CommonJS loader, and VM context for one worker.
 * @param options Settings that control this operation.
 * @returns The value returned by this function ({ load: (id: string, parent: string) => Promise<Module>; importEntry: (id: string, parent: string) => Promise<Namespace>; compile: (id: string, code: string, signature: string) => (...args: unknown[]) => Promise<void>; }).
 */
function createVmRegistry(options: WorkerOptions) {
  const context = createContext(constants.DONT_CONTEXTIFY);
  // ESM entries are plain namespace objects. A SourceTextModule would pin its context for the life of the process.
  const entries = new Map<string, EsmEntry>();
  const values = new Map<string, Namespace>();
  const loads = new Map<string, Promise<Module>>();
  const cache: NodeJS.Dict<NodeJS.Module> = Object.create(null);

  for (const name of Object.getOwnPropertyNames(globalThis)) {
    if (name in context) {
      continue;
    }

    const descriptor = Object.getOwnPropertyDescriptor(globalThis, name)!;

    // Host getters such as `crypto` check that `this` is the real global object, not the context.
    if (descriptor.get) {
      const get = descriptor.get;

      descriptor.get = () => Reflect.apply(get, globalThis, []);
    }
    if (descriptor.set) {
      descriptor.set = (value) => {
        Object.defineProperty(context, name, { value, writable: true, configurable: true });
      };
    }

    Object.defineProperty(context, name, descriptor);
  }

  context.global = context;
  context.console = console;
  context.TextEncoder = class extends TextEncoder {
    /**
     * encode.
     * @param input Input module specifier, source, or value.
     * @returns The value returned by this function (any).
     */
    override encode(input?: string) {
      return new context.Uint8Array(super.encode(input));
    }
  };

  const util = { ...hostRequire('node:util'), TextEncoder: context.TextEncoder };

  context.structuredClone = (value: unknown, options?: StructuredSerializeOptions) => {
    const clone = structuredClone(value, options);

    if (clone instanceof Error) {
      const type = Object.getPrototypeOf(clone).constructor.name;

      Object.setPrototypeOf(clone, context[type].prototype);
    }

    return clone;
  };

  /**
   * Runs a compiled CommonJS wrapper inside the worker's VM context.
   * @param mod Node module object being loaded.
   * @param script Compiled script to execute.
   * @param filename Source file path associated with the operation.
   * @returns The value returned by this function (void).
   */
  function runCommonJsScript(mod: NodeJS.Module, script: Script, filename: string) {
    const wrapper = script.runInContext(context);

    wrapper.call(mod.exports, mod.exports, mod.require, mod, filename, dirname(filename));
  }

  /**
   * Loads JavaScript through native require or the VM CommonJS compiler.
   * @param mod Node module object being loaded.
   * @param filename Source file path associated with the operation.
   * @returns The value returned by this function (void).
   */
  function loadJavaScriptModule(mod: NodeJS.Module, filename: string) {
    if (options.vmNative && isEsmFile(filename, pathToFileURL(filename).href)) {
      mod.exports = hostRequire(filename);
    } else {
      runCommonJsScript(mod, compileCommonJsScript(filename, options.domBundle), filename);
    }
  }

  const extensions: NodeJS.RequireExtensions = {
    '.js': loadJavaScriptModule,
    '.json': (mod, filename) => {
      mod.exports = context.JSON.parse(readFileSync(filename, 'utf8'));
    },
    '.node': (mod, filename) => {
      if (!options.vmNative) {
        throw new Error(`Native addons require isolate: true or test.vmNative: ${filename}`);
      }

      mod.exports = hostRequire(filename);
    },
  };

  class LocalModule extends CommonJsModule {
    static createRequire = createLocalRequire;

    /**
     * _compile.
     * @param code Source code being compiled or transformed.
     * @param filename Source file path associated with the operation.
     * @returns The value returned by this function (void).
     */
    _compile(code: string, filename: string) {
      runCommonJsScript(this, compileCommonJsScript(filename, options.domBundle, code), filename);
    }
  }

  /**
   * Creates a require function whose CommonJS modules execute in this VM context.
   * @param parent Parent module, suite, or URL used for lookup.
   * @returns The NodeJS.Require produced by createLocalRequire.
   */
  function createLocalRequire(parent: string | URL): NodeJS.Require {
    const native = createRequire(parent);
    /**
     * require.
     * @param id Module identifier or specifier being processed.
     * @returns The unknown produced by require.
     */
    const require = (id: string): unknown => {
      if (id === 'custom-test-runner' || (options.vitestAlias && id === 'vitest')) {
        return entries.get(api)!.namespace;
      }

      const filename = native.resolve(id);

      if (filename === 'node:module' || filename === 'module') {
        return LocalModule;
      }
      if (filename === 'node:util' || filename === 'util') {
        return util;
      }
      if (isBuiltin(filename)) {
        return native(filename);
      }
      if (cache[filename]) {
        return cache[filename].exports;
      }

      const mod = new LocalModule(filename);
      const url = pathToFileURL(filename).href;
      const loader = extensions[extname(filename)] ?? extensions['.js'];

      mod.filename = filename;
      mod.exports = new context.Object();
      mod.require = createLocalRequire(filename);
      cache[filename] = mod;

      try {
        const mock = Reflect.get(context, virtualModules)?.(url);

        if (mock) {
          mod.exports = mock();
        } else {
          loader(mod, filename);
        }

        mod.loaded = true;

        return mod.exports;
      } catch (error) {
        delete cache[filename];

        throw error;
      }
    };

    return Object.assign(require, native, { cache, extensions });
  }

  /**
   * Resolves a module ID from its parent, including the runner compatibility aliases.
   * @param id Module identifier or specifier being processed.
   * @param parent Parent module, suite, or URL used for lookup.
   * @returns The value returned by this function (string).
   */
  function resolveModuleUrl(id: string, parent: string) {
    if (id === 'custom-test-runner' || (options.vitestAlias && id === 'vitest')) {
      return api;
    }

    return import.meta.resolve(id, parent);
  }

  // Built-ins, host bundles and CommonJS. Returns undefined for ESM, which is evaluated in the context.
  /**
   * Loads host-provided CommonJS or builtin modules into namespace form when possible.
   * @param url Module URL used for lookup or evaluation.
   * @returns The Namespace | undefined produced by getHostNamespace.
   */
  function getHostNamespace(url: string): Namespace | undefined {
    if (url === viteRunner) {
      return createNamespace(vite);
    }
    if (url === rolldownUtils) {
      return createNamespace(hostRequire('rolldown/utils'));
    }
    // happy-dom shares prototypes across windows, so its loader is evaluated in each realm instead.
    if (url === dom && options.environment !== 'happy-dom') {
      return createNamespace(environment);
    }
    if (isBuiltin(url)) {
      const builtin = hostRequire(url);

      if (url === 'node:util') {
        return createNamespace(util);
      }
      if (url === 'node:module') {
        return createNamespace({ ...builtin, Module: LocalModule, createRequire: createLocalRequire }, LocalModule);
      }

      return createNamespace(builtin);
    }

    const filename = fileURLToPath(url);

    if (isEsmFile(filename, url)) {
      return undefined;
    }

    return createNamespace(createLocalRequire(url)(filename));
  }

  /**
   * Transforms and evaluates an ESM file in the VM context, updating its live namespace.
   * @param url Module URL used for lookup or evaluation.
   * @param filename Source file path associated with the operation.
   * @param entry Suite or test entry being processed.
   * @returns The value returned by this function (Promise<void>).
   */
  async function evaluateEsmModule(url: string, filename: string, entry: EsmEntry) {
    // Vite's SSR transform rewrites imports and exports into calls the registry supplies, so the module runs
    // as a Script like any other code here. Loading it with SourceTextModule instead pins its context.
    const { moduleRunnerTransform } = await import('vite');
    const source = readFileSync(filename, 'utf8');
    const transformed = await moduleRunnerTransform(source, null, url, source);

    if (!transformed) {
      throw new Error(`Cannot transform ${url}`);
    }

    const { namespace } = entry;
    const runModule = compileModule(context, url, transformed.code, signature);

    entry.started = true;
    await runModule(
      (id: string) => importModuleNamespace(resolveModuleUrl(id, url), false),
      (id: string) => Promise.resolve(importModuleNamespace(resolveModuleUrl(id, url), true)),
      namespace,
      (source: Namespace) => copyNamedExports(namespace, source),
      (name: string, getter: () => unknown) => {
        Object.defineProperty(namespace, name, { enumerable: true, configurable: true, get: getter });
      },
      /**
       * resolve.
       * @param id Module identifier or specifier being processed.
       * @returns The value produced by this function.
       */
      { url, filename, dirname: dirname(filename), main: false, resolve: (id: string) => resolveModuleUrl(id, url) },
    );
  }

  /**
   * Returns a cached ESM entry or starts evaluating a new one.
   * @param url Module URL used for lookup or evaluation.
   * @param filename Source file path associated with the operation.
   * @returns The EsmEntry produced by getOrCreateEsmEntry.
   */
  function getOrCreateEsmEntry(url: string, filename: string): EsmEntry {
    const found = entries.get(url);

    if (found) {
      return found;
    }

    const entry: EsmEntry = { namespace: Object.create(null), started: false, evaluating: true };

    entries.set(url, entry);
    entry.evaluation = evaluateEsmModule(url, filename, entry).then(
      () => {
        entry.evaluating = false;
      },
      (error: unknown) => {
        entries.delete(url);
        entry.evaluating = false;
        throw error;
      },
    );
    // Importers observe this promise; this handler prevents an early unhandled rejection before they attach.
    void entry.evaluation.catch(() => {});

    return entry;
  }

  // A static import of a module whose body is already running is an import cycle: return its partial namespace,
  // as ESM does, rather than waiting on the module that is waiting on us.
  /**
   * Imports a namespace, returning partial exports for active static import cycles.
   * @param url Module URL used for lookup or evaluation.
   * @param dynamic Whether the import is dynamic.
   * @returns The Namespace | Promise<Namespace> produced by importModuleNamespace.
   */
  function importModuleNamespace(url: string, dynamic: boolean): Namespace | Promise<Namespace> {
    const known = values.get(url);

    if (known) {
      return known;
    }

    let entry = entries.get(url);

    if (!entry) {
      const value = getHostNamespace(url);

      if (value) {
        values.set(url, value);

        return value;
      }

      entry = getOrCreateEsmEntry(url, fileURLToPath(url));
    }

    if (!dynamic && entry.started && entry.evaluating) {
      return entry.namespace;
    }

    return entry.evaluation!.then(() => entry.namespace);
  }

  /**
   * Imports a module entry from a parent URL and resolves its namespace.
   * @param id Module identifier or specifier being processed.
   * @param parent Parent module, suite, or URL used for lookup.
   * @returns The Promise<Namespace> produced by importVmEntry.
   */
  function importVmEntry(id: string, parent: string): Promise<Namespace> {
    return Promise.resolve(importModuleNamespace(resolveModuleUrl(id, parent), true));
  }

  /**
   * Loads a module through Node's VM Module API for dynamic import handling.
   * @param id Module identifier or specifier being processed.
   * @param parent Parent module, suite, or URL used for lookup.
   * @returns The Promise<Module> produced by loadVmModule.
   */
  function loadVmModule(id: string, parent: string): Promise<Module> {
    const url = resolveModuleUrl(id, parent);
    let pending = loads.get(url);

    if (!pending) {
      pending = Promise.resolve(importModuleNamespace(url, true)).then(async (namespace) => {
        const mod = new SyntheticModule(
          Object.keys(namespace),
          function () {
            for (const key of Object.keys(namespace)) {
              this.setExport(key, namespace[key]);
            }
          },
          { context, identifier: url },
        );

        await mod.link(() => {
          throw new Error(`Unexpected import from ${url}`);
        });
        await mod.evaluate();

        return mod;
      });
      loads.set(url, pending);
    }

    return pending;
  }

  return { load: loadVmModule, importEntry: importVmEntry, compile: compileModule.bind(null, context) };
}

// Native bindings can check VM regex literals against the worker's constructor. The worker is terminated, not reused.
/**
 * Makes VM-created regular expressions pass host native RegExp instance checks.
 * @returns Nothing.
 */
function patchRegExp() {
  Object.defineProperty(RegExp, Symbol.hasInstance, {
    configurable: true,
    /**
     * value.
     * @param this Receiver value used as the function context.
     * @param value Value being processed.
     * @returns The value returned by this function (boolean).
     */
    value(this: typeof RegExp, value: unknown) {
      return (this === RegExp && types.isRegExp(value)) || Function.prototype[Symbol.hasInstance].call(this, value);
    },
  });
}

/**
 * One VM context for the whole worker (`isolate: false` with `vm: true`): setup files and dependencies load once and
 * files share globals and modules, as they do outside a VM, but none of it runs on the worker's own globals.
 * @param options Settings that control this operation.
 * @param request Callback used to request module information from the parent.
 * @returns The value returned by this function (Promise<{ run: (file: string) => Promise<import("../runner/types.js").TestResult[]>; close: () => Promise<void>; }>).
 */
export async function createSharedRuntime(options: WorkerOptions, request: Parameters<typeof createRuntime>[1]) {
  if (options.vmNative) {
    patchRegExp();
  }

  const { load, importEntry, compile } = createVmRegistry(options);
  const instance = await dynamicImportScope.run(load, async () => {
    const { createRuntime } = (await importEntry(runtime, import.meta.url)) as typeof import('./file-runtime.js');

    return createRuntime(structuredClone(options), request, compile);
  });

  return {
    /**
     * run.
     * @param file Test or configuration file path being processed.
     * @returns Returns a value of type Promise<import("../runner/types.js").TestResult[]>.
     */
    run: (file: string) => dynamicImportScope.run(load, () => instance.run(file)),
    close: () => dynamicImportScope.run(load, () => instance.close()),
  };
}
