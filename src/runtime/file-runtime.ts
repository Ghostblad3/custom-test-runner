import type { WorkerOptions } from './protocol.js';
import type { TestResult } from '../runner/types.js';
import { errorText } from '../runner/error-format.js';
import { runCollected } from '../runner/execution.js';
import { withCollection } from '../runner/collection.js';
import { within } from '../runner/timeout.js';
import { registerHooks } from 'node:module';
import { setupEnvironment } from './environment.js';
import * as api from '../index.js';
import { createModuleLoader } from '../modules/loader.js';
import { configureSnapshots, saveSnapshots } from '../snapshots/manager.js';

const realImmediate = globalThis.setImmediate;

/**
 * Runs one test file, collecting results and cleaning up worker state afterward.
 * @param file Test or configuration file path being processed.
 * @param runner Module runner used to resolve and evaluate imports.
 * @param options Settings that control this operation.
 * @returns The Promise<TestResult[]> produced by runFile.
 */
async function runFile(
  file: string,
  runner: ReturnType<typeof createModuleLoader>,
  options: WorkerOptions,
): Promise<TestResult[]> {
  const unhandled: unknown[] = [];
  /** Captures process-level failures only when no other listener will handle them. */
  /**
   * capture.
   * @param event Process event whose error should be captured.
   * @returns The value produced by this function.
   */
  const capture = (event: 'unhandledRejection' | 'uncaughtException') => (error: unknown) => {
    if (process.listenerCount(event) === 1) {
      unhandled.push(error);
    }
  };
  const rejection = capture('unhandledRejection');
  const exception = capture('uncaughtException');

  process.on('unhandledRejection', rejection);
  process.on('uncaughtException', exception);

  runner.begin();
  try {
    await configureSnapshots(file, options.update, options.vitestAlias);
    const results = await withCollection(async () => {
      for (let i = 0, n = options.setup.length; i < n; i++) {
        const path = options.setup[i];

        await within(() => runner.importEntry(path, !options.isolate), options.hookTimeout, `Setup file ${path}`);
      }

      await within(() => runner.importEntry(file, !options.isolate), options.hookTimeout, `Collection of ${file}`);

      return runCollected(options);
    });

    api.vi.useRealTimers();
    await new Promise<void>((resolve) => realImmediate(resolve));

    for (let i = 0, n = unhandled.length; i < n; i++) {
      results.push({ name: 'unhandled error', status: 'failed', errors: [errorText(unhandled[i])] });
    }

    if (options.update && !results.some((test) => test.status === 'failed')) {
      await saveSnapshots();
    }

    return results;
  } finally {
    process.off('unhandledRejection', rejection);
    process.off('uncaughtException', exception);
    api.vi.useRealTimers();

    if (options.isolate === false) {
      runner.end();
    }
  }
}

/**
 * Sets up worker globals, module loading, and optional compatibility aliases.
 * @param options Settings that control this operation.
 * @param request Callback used to request module information from the parent.
 * @param compile Compiler that turns module source into an executable function.
 * @returns The value returned by this function (Promise<{ run: (file: string) => Promise<TestResult[]>; close: () => Promise<void>; }>).
 */
export async function createRuntime(
  options: WorkerOptions,
  request: Parameters<typeof createModuleLoader>[1],
  compile?: Parameters<typeof createModuleLoader>[2],
) {
  const teardown = await setupEnvironment(options, globalThis);
  let runner: ReturnType<typeof createModuleLoader> | undefined;
  let alias: ReturnType<typeof registerHooks> | undefined;

  try {
    const modules = createModuleLoader(options.root, request, compile);

    runner = modules;

    if (options.vitestAlias && !options.vm) {
      alias = registerHooks({
        /**
         * resolve.
         * @param specifier Module specifier to resolve or import.
         * @param context Assertion, VM, or runtime context used by the operation.
         * @param nextResolve Next Node loader hook for resolving a module.
         * @returns The value returned by this function (import("module").ResolveFnOutput).
         */
        resolve(specifier, context, nextResolve) {
          // Dependencies externalized by Vite are loaded directly by Node.
          if (specifier === 'vitest') {
            return {
              url: new URL('../index.js', import.meta.url).href,
              format: 'module',
              shortCircuit: true,
            };
          }

          return nextResolve(specifier, context);
        },
      });
    }
    if (options.globals) {
      for (const [name, value] of Object.entries({
        test: api.test,
        it: api.it,
        describe: api.describe,
        suite: api.suite,
        beforeAll: api.beforeAll,
        beforeEach: api.beforeEach,
        afterAll: api.afterAll,
        afterEach: api.afterEach,
        onTestFinished: api.onTestFinished,
        expect: api.expect,
        assert: api.assert,
        vi: api.vi,
        vitest: api.vitest,
      })) {
        Object.defineProperty(globalThis, name, {
          value,
          writable: true,
          configurable: true,
        });
      }
    }

    /**
     * run.
     * @param file Test or configuration file path being processed.
     * @returns The value produced by this function.
     */
    return { run: (file: string) => runFile(file, modules, options), close };
  } catch (error) {
    await close();

    throw error;
  }

  /** Tears down the environment, module runner, and optional Node hook. */
  async function close() {
    try {
      teardown();
    } finally {
      try {
        await runner?.close();
      } finally {
        alias?.deregister();
      }
    }
  }
}
