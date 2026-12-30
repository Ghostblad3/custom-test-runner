import type { ViteDevServer } from 'vite';
import type { Environment, TestConfig } from '../config.js';
import type { TestResult } from '../runner/types.js';
import { readFile } from 'node:fs/promises';
import { basename, join, relative } from 'node:path';
import { buildDomBundle, findDomBundle } from '../runtime/dom-bundle.js';
import { createHoistTransform } from '../modules/hoists.js';
import { errorText, isEnvironment } from './config.js';
import type { PrewarmedWorker } from './prewarm.js';
import { createFileWorker } from './worker.js';
import { planScheduleFromHistory, saveDurationHistory } from './history.js';

interface ExecutionOptions {
  root: string;
  workers: number;
  mode: Environment;
  test: TestConfig;
  setup: string[];
  vitestAlias: boolean;
  isolate: boolean;
  historySchedule: boolean;
  update: boolean;
  name?: string;
  shuffle?: number;
  testTimeout: number;
  hookTimeout: number;
}

/**
 * Runs all test files with a bounded worker pool and closes the Vite server afterward.
 * @param server Vite server configuration.
 * @param files Test file paths to process.
 * @param options Settings that control this operation.
 * @param prewarmed Already started worker available for reuse.
 * @returns The Promise<TestResult[][]> produced by runTestFiles.
 */
export async function runTestFiles(
  server: ViteDevServer,
  files: string[],
  options: ExecutionOptions,
  prewarmed?: PrewarmedWorker,
): Promise<TestResult[][]> {
  const results: TestResult[][] = [];

  try {
    const environment = server.environments.ssr;

    if (!environment) {
      throw new Error('Vite SSR environment is required');
    }

    // Explicit native entry points can pass realm-sensitive values to Node addons.
    const external = environment.config.resolve.external;
    const nativeEntry =
      Array.isArray(external) && external.some((id) => id.startsWith('file://') || id.endsWith('.node'));
    const rewriteHoists = createHoistTransform();
    const bundles = new Map<Environment, string>();
    let happyDomBuild: Promise<void> | undefined;
    let next = 0;
    const fileDurations: (number | undefined)[] = [];

    /**
     * Builds runtime options for one worker environment, prebuilding a DOM bundle when useful.
     * @param mode Execution mode or behavior to apply.
     * @returns The value returned by this function (Promise<{ root: string; environment: Environment; environmentOptions: Partial<Record<"jsdom" | "happy-dom", Record<string, unknown>>> | undefined; setup: string[]; globals: boolean; restoreMocks: boolean; clearMocks: boolean; vitestAlias: boolean; isolate: boolean; vmNative: boolean | undefined; vm: boolean; update: boolean; name: string | undefined; shuffle: number | undefined; testTimeout: number; hookTimeout: number; } | { domBundle: string | null; root: string; environment: Environment; environmentOptions: Partial<Record<"jsdom" | "happy-dom", Record<string, unknown>>> | undefined; setup: string[]; globals: boolean; restoreMocks: boolean; clearMocks: boolean; vitestAlias: boolean; isolate: boolean; vmNative: boolean | undefined; vm: boolean; update: boolean; name: string | undefined; shuffle: number | undefined; testTimeout: number; hookTimeout: number; }>).
     */
    async function workerOptions(mode: Environment) {
      const settings = createWorkerOptions(options, mode);

      if (nativeEntry && settings.vm && !settings.vmNative) {
        settings.vm = false;
      }
      if (mode === 'node') {
        return settings;
      }

      // Retry misses: the first run can finish building the bundle during execution.
      let domBundle = bundles.get(mode) ?? (await findDomBundle(options.root, mode));

      if (!domBundle && mode === 'happy-dom' && settings.vm) {
        happyDomBuild ??= buildDomBundle(options.root, mode);

        await happyDomBuild;
        domBundle = await findDomBundle(options.root, mode);

        if (!domBundle) {
          return { ...settings, vm: false, domBundle: null };
        }
      }

      if (domBundle) {
        bundles.set(mode, domBundle);
      }

      return { ...settings, domBundle: domBundle ?? null };
    }

    // The parent is idle while workers boot, so transform the first files before they ask for them.
    // These warmups are speculative; the worker's actual request handles errors and can retry.
    for (const file of files.slice(0, options.workers)) {
      void environment.warmupRequest(file).catch(() => {});
    }
    // Workers wait on the parent for transforms, and the parent is idle about half the time. Each slot therefore
    // warms the files it will run next. Three rounds of the slot width was the measured best for the stride
    // schedule; deeper lookahead gave no further gain.
    const warmAhead = 3;
    const warmed = new Set<number>();
    /**
     * warm.
     * @param index Zero-based position in the containing list.
     * @returns The value produced by this function.
     */
    const warm = (index: number) => {
      if (index >= files.length || warmed.has(index)) {
        return;
      }
      warmed.add(index);
      // Warming ahead must not delay the worker that will request this file.
      void environment.warmupRequest(files[index]).catch(() => {});
    };

    const width = Math.min(options.workers, files.length);
    // Opt-in (historySchedule): balance slots using the per-file durations the previous run saved.
    const historyFile = join(options.root, 'node_modules', '.cache', 'custom-test-runner', 'durations.json');
    const useHistory = options.historySchedule;
    const planned = useHistory ? await planScheduleFromHistory(historyFile, files, width) : undefined;
    const plan = planned?.slots;
    // Saved timings change which files share a reused worker, so a run that uses them must say so and show the layout.
    if (plan) {
      const lines = plan.map(
        (slot, s) => `  worker ${s + 1}: ${slot.map((i) => relative(options.root, files[i])).join(', ') || '(none)'}`,
      );

      process.stdout.write(
        `Scheduling isolate: false files with saved timings from ${relative(options.root, historyFile)}\n${lines.join('\n')}\n`,
      );
    }
    // Reused workers keep fixed file lists so their state and file order do not depend on timing.
    const lists = options.isolate === false ? plan : undefined;
    const pool = Array.from({ length: width }, async (_, slot) => {
      let cursor = slot;
      /**
       * take next.
       * @returns The number | undefined produced by takeNext.
       */
      const takeNext = (): number | undefined => {
        if (options.isolate !== false) {
          return next < files.length ? next++ : undefined;
        }
        if (lists) {
          return lists[slot].shift();
        }
        if (cursor >= files.length) {
          return undefined;
        }

        const index = cursor;

        cursor += width;

        return index;
      };

      // One reusable worker per environment: a slot that alternates between node and happy-dom files keeps both,
      // instead of respawning a worker (and re-loading its DOM bundle and modules) on every switch.
      const workers = new Map<Environment, ReturnType<typeof createFileWorker>>();

      /**
       * Closes and removes the worker cached for one environment.
       * @param mode Execution mode or behavior to apply.
       * @returns The Promise<void> produced by closeWorker.
       */
      async function closeWorker(mode: Environment): Promise<void> {
        const previous = workers.get(mode);

        workers.delete(mode);
        await previous?.close();
      }

      try {
        for (let index = takeNext(); index !== undefined; index = takeNext()) {
          const file = files[index];
          let fileEnvironment: Environment = options.mode;

          // Warm what this slot will actually take next, which depends on the schedule:
          // - dynamic (default): the shared queue, whose head is `next`
          // - history plan: this slot's remaining list
          // - stride (isolate: false): every `width` files after this one
          if (options.isolate !== false) {
            for (let j = next; j < Math.min(files.length, next + width * warmAhead); j++) {
              warm(j);
            }
          } else if (lists) {
            for (let k = 0; k < warmAhead && k < lists[slot].length; k++) {
              warm(lists[slot][k]);
            }
          } else {
            for (let k = 1; k <= warmAhead; k++) {
              warm(index + width * k);
            }
          }

          try {
            const source = await readFile(file, 'utf8');
            const override = source.match(
              /^\s*(?:\/[/*]+|\*)\s*@(?:custom-test-runner|vitest)-environment[ \t]+([\w-]+)/m,
            )?.[1];

            if (override !== undefined && !isEnvironment(override)) {
              throw new Error(`Unsupported test environment: ${override}`);
            }

            fileEnvironment = override ?? options.mode;

            let worker = workers.get(fileEnvironment);

            if (!worker) {
              worker = createFileWorker(environment, await workerOptions(fileEnvironment), rewriteHoists, prewarmed);
              workers.set(fileEnvironment, worker);
            }

            const runStart = performance.now();
            const { results: fileResults, reusable } = await worker.run(file);
            const runMs = performance.now() - runStart;

            fileDurations[index] = runMs;

            if (!reusable) {
              await closeWorker(fileEnvironment);
            }

            results[index] = fileResults;

            if (!fileResults.length) {
              throw new Error(`No tests collected in ${basename(file)}`);
            }
          } catch (error) {
            results[index] = [{ name: 'file', status: 'failed', errors: [errorText(error)] }];
            await closeWorker(fileEnvironment);
          }
        }
      } finally {
        await Promise.all([...workers.keys()].map(closeWorker));
      }
    });

    await Promise.all(pool);

    if (process.env.CTR_WORKER_STATS) {
      const transformed = [...environment.moduleGraph.idToModuleMap.values()].filter(
        (module) => module.transformResult,
      ).length;
      console.error(`[ctr-transform-stats] modules=${transformed}`);
    }

    if (useHistory) {
      await saveDurationHistory(historyFile, files, fileDurations);
    }
    return results;
  } finally {
    await server.close();
  }
}

/**
 * Converts CLI settings into the structured data expected by each worker.
 * @param options Settings that control this operation.
 * @param environment Runtime environment to select or configure.
 * @returns The value returned by this function ({ root: string; environment: Environment; environmentOptions: Partial<Record<"jsdom" | "happy-dom", Record<string, unknown>>> | undefined; setup: string[]; globals: boolean; restoreMocks: boolean; clearMocks: boolean; vitestAlias: boolean; isolate: boolean; vmNative: boolean | undefined; vm: boolean; update: boolean; name: string | undefined; shuffle: number | undefined; testTimeout: number; hookTimeout: number; }).
 */
function createWorkerOptions(options: ExecutionOptions, environment: Environment) {
  return {
    root: options.root,
    environment,
    environmentOptions: options.test.environmentOptions,
    setup: options.setup,
    globals: options.test.globals ?? false,
    restoreMocks: options.test.restoreMocks ?? false,
    // Vitest's default: call history is cleared before each test attempt, so a save that lands after one test's teardown is not counted by the next.
    clearMocks: options.test.clearMocks ?? true,
    vitestAlias: options.vitestAlias,
    isolate: options.isolate,
    vmNative: options.test.vmNative,
    vm: options.isolate === false && options.test.vm === true,
    update: options.update,
    name: options.name,
    shuffle: options.shuffle,
    testTimeout: options.testTimeout,
    hookTimeout: options.hookTimeout,
  };
}
