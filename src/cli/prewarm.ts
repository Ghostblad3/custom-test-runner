import { type Worker, Worker as ThreadWorker } from 'node:worker_threads';
import type { Environment } from '../config.js';
import { readFile } from 'node:fs/promises';
import { getCompileCacheDir } from 'node:module';
import { resolve } from 'node:path';
import { parseArgs } from 'node:util';
import type { WorkerPrewarm } from '../runtime/protocol.js';

const configNames = ['custom-test-runner.config', 'vite.config'];
const extensions = ['ts', 'mts', 'cts', 'js', 'mjs', 'cjs'];
const domEnvironments = ['jsdom', 'happy-dom'] as const;

export interface PrewarmedWorker {
  /** Hands the worker to its first user, or returns undefined if it already failed. */
  take(): Worker | undefined;
  /** Stops the worker if nobody took it. */
  discard(): Promise<void>;
}

/**
 * Starts a test worker thread whose options arrive later in an init message.
 * @param prewarm Worker prewarm settings to pass to the new thread.
 * @param vm Whether to run the worker in a shared VM context.
 * @returns The Worker produced by spawnWorker.
 */
export function spawnWorker(prewarm?: WorkerPrewarm, vm = false): Worker {
  const cache = getCompileCacheDir();

  // Externals are loaded by Node's own resolver, which only offers the `development` export condition when asked.
  // Vitest runs in development mode, so packages such as @emotion/sheet must get their development builds too.
  // Without it, emotion picks its production build, which writes CSS with insertRule and leaves style text empty.
  const execArgv = [...process.execArgv];
  if (process.env.NODE_ENV !== 'production') {
    execArgv.push('--conditions=development');
  }
  if (vm) {
    execArgv.push('--experimental-vm-modules', '--experimental-import-meta-resolve');
  }

  return new ThreadWorker(new URL('../runtime/worker.js', import.meta.url), {
    workerData: prewarm,
    execArgv,
    env: cache ? { ...process.env, NODE_COMPILE_CACHE: cache } : undefined,
  });
}

/**
 * Guesses the DOM environment from argv or the config text, without loading Vite.
 * @param args Arguments supplied to the function or mock call.
 * @returns The { root: string; environment: Environment } | undefined produced by guessEnvironment.
 */
async function guessEnvironment(args: string[]): Promise<{ root: string; environment: Environment } | undefined> {
  const { values } = parseArgs({
    args,
    strict: false,
    options: {
      config: { type: 'string', short: 'c' },
      root: { type: 'string' },
      environment: { type: 'string' },
      help: { type: 'boolean', short: 'h' },
    },
  });

  if (values.help) {
    return undefined;
  }

  const root = resolve(typeof values.root === 'string' ? values.root : process.cwd());
  let environment = typeof values.environment === 'string' ? values.environment : undefined;

  {
    const candidates = typeof values.config === 'string' ? [resolve(root, values.config)] : [];

    if (typeof values.config !== 'string') {
      for (let i = 0, n = configNames.length; i < n; i++) {
        const name = configNames[i];

        for (let j = 0, m = extensions.length; j < m; j++) {
          candidates.push(resolve(root, `${name}.${extensions[j]}`));
        }
      }
    }

    for (let i = 0, n = candidates.length; i < n; i++) {
      const path = candidates[i];
      let text: string;

      try {
        text = await readFile(path, 'utf8');
      } catch {
        continue;
      }

      environment ??= /\benvironment\s*:\s*['"](jsdom|happy-dom)['"]/.exec(text)?.[1];

      break;
    }
  }

  return domEnvironments.includes(environment as never) ? { root, environment: environment as Environment } : undefined;
}

/**
 * Spawns one worker before Vite is imported so its DOM library loads in parallel with startup.
 * A wrong guess only wastes work on that thread; the real options arrive later.
 * @param args Arguments supplied to the function or mock call.
 * @returns The prewarmed worker, or undefined when no DOM environment is detected.
 */
export async function startPrewarm(args: string[]): Promise<PrewarmedWorker | undefined> {
  const guess = await guessEnvironment(args);

  if (!guess) {
    return undefined;
  }

  let worker: Worker | undefined = spawnWorker(guess);
  let alive = true;

  worker.on('error', () => {
    alive = false;
  });
  worker.on('exit', () => {
    alive = false;
  });

  return {
    take() {
      const taken = alive ? worker : undefined;

      // An exited prewarm worker has no useful result; terminate it without blocking this synchronous handoff.
      if (!taken) {
        void worker?.terminate();
      }

      worker = undefined;

      return taken;
    },
    async discard() {
      const unused = worker;

      worker = undefined;
      await unused?.terminate();
    },
  };
}
