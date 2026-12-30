import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import type { Environment } from '../config.js';
import type { WorkerOptions } from './protocol.js';

interface DOMWindow {
  AbortController: typeof AbortController;
  EventTarget: typeof EventTarget;
  document: unknown;
  close: () => void;
}

const windowPreferredGlobals = new Set([
  'AbortController',
  'AbortSignal',
  'CustomEvent',
  'DOMException',
  'Event',
  'EventTarget',
  'FormData',
  'File',
  'Blob',
  'Headers',
  'MessageEvent',
  'ErrorEvent',
  'navigator',
  'localStorage',
  'sessionStorage',
]);
const excludedWindowGlobals = new Set([
  'global',
  'globalThis',
  'window',
  'self',
  'top',
  'parent',
  'undefined',
  'NaN',
  'Infinity',
]);
const nativeFetchGlobals = new Set(['Headers', 'AbortController', 'AbortSignal']);

/**
 * Adapts host AbortSignals to the DOM realm expected by its EventTarget implementation.
 * @param window DOM window whose abort signal is bridged to the Node environment.
 * @returns The value returned by this function (() => void).
 */
function bridgeAbortSignals(window: DOMWindow) {
  const prototype = window.EventTarget.prototype;
  const original = prototype.addEventListener;
  const signals = new WeakMap<AbortSignal, AbortSignal>();

  /**
   * function.
   * @param type Hook phase or value category being processed.
   * @param listener Event listener to register.
   * @param options Settings that control this operation.
   * @returns The value produced by this function.
   */
  prototype.addEventListener = function (type, listener, options) {
    const config = typeof options === 'object' ? options : undefined;
    const signal = config?.signal;

    if (config && signal instanceof AbortSignal) {
      let compatible = signals.get(signal);

      if (!compatible) {
        const controller = new window.AbortController();

        compatible = controller.signal;

        if (signal.aborted) {
          controller.abort(signal.reason);
        } else {
          signal.addEventListener('abort', () => controller.abort(signal.reason), { once: true });
        }

        signals.set(signal, compatible);
      }

      options = { capture: config.capture, once: config.once, passive: config.passive, signal: compatible };
    }

    return original.call(this, type, listener, options);
  };

  return () => {
    prototype.addEventListener = original;
  };
}

/**
 * Resolves an environment package from the project or the runner installation.
 * @param root Project root directory used for resolving files.
 * @param environment Runtime environment to select or configure.
 * @returns The string produced by resolveEnvironment.
 */
function resolveEnvironment(root: string, environment: string): string {
  // The project first; then the runner's own install, which is where pnpm hoists DOM peers that
  // Vitest finds (a project with no direct jsdom dependency still runs its jsdom files).
  for (const from of [resolve(root, 'package.json'), import.meta.url]) {
    try {
      return pathToFileURL(createRequire(from).resolve(environment)).href;
    } catch (error) {
      if (!(error instanceof Error && 'code' in error && error.code === 'MODULE_NOT_FOUND')) {
        throw error;
      }
    }
  }

  return pathToFileURL(createRequire(resolve(root, 'package.json')).resolve(environment)).href;
}

/**
 * Imports the DOM library, preferring the cached bundle when already built.
 * @param root Project root directory used for resolving files.
 * @param environment Runtime environment to select or configure.
 * @param bundle Optional prebuilt DOM bundle path.
 * @returns The value returned by this function (Promise<any>).
 */
async function importEnvironment(root: string, environment: Environment, bundle?: string | null) {
  // Only speculative prewarming and standalone callers lack the parent's lookup result.
  if (bundle === undefined && environment !== 'node') {
    const { findDomBundle } = await import('./dom-bundle.js');

    bundle = await findDomBundle(root, environment);
  }

  if (bundle) {
    try {
      // The bundle is always CommonJS. Avoid scanning it for synthetic ESM exports.
      const dom = createRequire(import.meta.url)(bundle);

      return dom.JSDOM || dom.Window ? dom : dom.default;
    } catch {}
  }

  return import(resolveEnvironment(root, environment));
}

/**
 * Imports the DOM library early so the later setup finds it in the module cache.
 * @param root Project root directory used for resolving files.
 * @param environment Runtime environment to select or configure.
 * @returns Nothing.
 */
export function preloadEnvironment(root: string, environment: Environment): void {
  if (environment === 'node') {
    return;
  }

  // Preloading is speculative; normal setup reports any environment load failure.
  void importEnvironment(root, environment).catch(() => {});
}

/**
 * Installs a Node or DOM test environment and returns a function that restores the target globals.
 * @param options Settings that control this operation.
 * @param target Destination object or runtime target to update.
 * @returns The value returned by this function (Promise<() => void>).
 */
export async function setupEnvironment(options: WorkerOptions, target: typeof globalThis = globalThis) {
  const { environment, environmentOptions, root } = options;

  if (environment === 'node') {
    return () => {};
  }

  // Node creates MessageEvent lazily, on the first BroadcastChannel message, and it extends whatever global Event
  // exists at that moment. Touching it here, before the DOM Event is installed below, keeps Node's own Event class.
  void globalThis.MessageEvent;

  let dom: Awaited<ReturnType<typeof importEnvironment>>;

  try {
    dom = await importEnvironment(root, environment, options.domBundle);
  } catch (error) {
    throw new Error(`Install ${environment} in the test project to use the ${environment} environment`, {
      cause: error,
    });
  }

  const config = { url: 'http://localhost:3000/', ...environmentOptions?.[environment] };
  const window: DOMWindow =
    environment === 'jsdom'
      ? new dom.JSDOM('', {
          pretendToBeVisual: true,
          // Otherwise window.Object and other intrinsics refer to the persistent host realm.
          ...(options.vm ? { runScripts: 'outside-only' } : {}),
          ...config,
        }).window
      : new dom.Window(config);
  const nativeFetch = options.vitestAlias;
  const restoreEvents = nativeFetch ? bridgeAbortSignals(window) : undefined;
  const hostNow = Date.now;
  const bridgeClock = environment === 'jsdom' && target !== globalThis;
  const previous = new Map<string, PropertyDescriptor | undefined>();

  /**
   * Saves and replaces one configurable property on the test global target.
   * @param key Property or lookup key to inspect.
   * @param descriptor Property descriptor to define.
   * @returns The value returned by this function (void).
   */
  function define(key: string, descriptor: PropertyDescriptor) {
    const previousDescriptor = Object.getOwnPropertyDescriptor(target, key);

    if (previousDescriptor && !previousDescriptor.configurable) {
      return;
    }

    previous.set(key, previousDescriptor);
    Object.defineProperty(target, key, { configurable: true, ...descriptor });
  }

  try {
    // jsdom creates event timestamps in the worker realm, outside the file's fake clock.
    if (bridgeClock) {
      Date.now = () => target.Date.now();
    }

    const testWindow = options.vitestAlias ? target : window;
    const windowKeys = ['window', 'self', 'top', 'parent'];

    for (let i = 0; i < 4; i++) {
      define(windowKeys[i], { value: testWindow, writable: true });
    }

    const keys = new Set<string>();

    for (let object = window; object && object !== Object.prototype; object = Object.getPrototypeOf(object)) {
      for (const key of Object.getOwnPropertyNames(object)) {
        keys.add(key);
      }
    }

    for (const key of keys) {
      if (nativeFetch && nativeFetchGlobals.has(key) && key in target) {
        continue;
      }
      if (excludedWindowGlobals.has(key) || (key in target && !windowPreferredGlobals.has(key))) {
        continue;
      }

      define(key, {
        get: () => {
          const value = Reflect.get(window, key);

          return typeof value === 'function' && /^[a-z]/.test(key) ? value.bind(window) : value;
        },
        /**
         * set.
         * @param value Value being processed.
         * @returns Returns nothing.
         */
        set: (value) => {
          Reflect.set(window, key, value);
        },
      });
    }
  } catch (error) {
    teardown();

    throw error;
  }

  return teardown;

  /**
   * Closes the DOM window and restores the target's previous globals.
   * @returns Nothing.
   */
  function teardown() {
    try {
      window.close();
    } finally {
      if (bridgeClock) {
        Date.now = hostNow;
      }

      restoreEvents?.();

      for (const [key, descriptor] of previous) {
        if (descriptor) {
          Object.defineProperty(target, key, descriptor);
        } else {
          Reflect.deleteProperty(target, key);
        }
      }
    }
  }
}
