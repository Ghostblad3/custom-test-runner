import type { FetchResult } from 'vite/module-runner';
import type { ParentMessage, WorkerCommand, WorkerCompletion, WorkerOptions, WorkerPrewarm } from './protocol.js';
import type { createRuntime } from './file-runtime.js';
import { writeSync } from 'node:fs';
import { flushCompileCache } from 'node:module';
import { parentPort, workerData } from 'node:worker_threads';
import { preloadEnvironment } from './environment.js';
import { errorText } from '../runner/error-format.js';
import { resolveKey } from '../modules/resolve-key.js';

if (!parentPort) {
  throw new Error('Test worker requires a parent port');
}

const port = parentPort;
let initialize: (value: WorkerOptions) => void;
const initialized = new Promise<WorkerOptions>((resolve) => {
  initialize = resolve;
});
const prewarm: WorkerPrewarm | undefined = workerData;

if (prewarm) {
  preloadEnvironment(prewarm.root, prewarm.environment);
}

let sequence = 0;
// Stores the promise callbacks directly; `started` is only set when wait stats are enabled.
const replies = new Map<
  number,
  { resolve(value: FetchResult | string): void; reject(error: Error): void; started: number }
>();
let receiveCommand: (command: WorkerCommand) => void;

/** Waits for the parent to send the next worker command. */
function nextCommand() {
  return new Promise<WorkerCommand>((resolve) => {
    receiveCommand = resolve;
  });
}

port.on('message', (message: ParentMessage) => {
  if (message.kind === 'prefetch') {
    for (const [url, value] of message.entries) {
      if (!prefetched.has(url)) {
        prefetched.set(url, value);
      }
    }
    for (const [key, id] of message.resolutions) {
      prefetchedResolutions.set(key, id);
    }

    return;
  }
  if (message.kind === 'init') {
    initialize(message.options);

    return;
  }
  if (message.kind !== 'response') {
    receiveCommand(message);

    return;
  }

  const waiter = replies.get(message.sequence);

  if (!waiter) {
    return;
  }

  replies.delete(message.sequence);

  if (waitStats) {
    const now = performance.now();
    waitStats.waitMs += now - waiter.started;
    if (!replies.size) {
      waitStats.pendingMs += now - waitingSince;
    }
  }

  if ('error' in message) {
    waiter.reject(new Error(message.error));
  } else {
    waiter.resolve(message.value);
  }
});

// EXPERIMENT (CTR_WORKER_STATS=1): time this worker spends waiting for parent replies, printed once when it closes.
const waitStats = process.env.CTR_WORKER_STATS
  ? { sends: 0, waitMs: 0, pendingMs: 0, runMs: 0, prefetchUsed: 0 }
  : undefined;
const born = performance.now();
let waitingSince = 0;

/**
 * Sends a module request to the parent and waits for its response.
 * @param message Message or request payload to process.
 * @returns The Promise<FetchResult | string> produced by send.
 */
function send(message: Parameters<Parameters<typeof createRuntime>[1]>[0]): Promise<FetchResult | string> {
  return new Promise((resolve, reject) => {
    const id = sequence++;

    const started = waitStats ? performance.now() : 0;
    if (waitStats) {
      waitStats.sends++;
      if (!replies.size) {
        waitingSince = started;
      }
    }
    replies.set(id, { resolve, reject, started });
    // Every caller builds a fresh message literal, so the id can be attached in place instead of copying it.
    port.postMessage(Object.assign(message, { sequence: id }));
  });
}

// A module's transformed result does not change during a run, but the module runner drops its cache between
// files, so a reused worker used to ask the parent for every import of every file. Memoize fetches for the worker's
// lifetime. Absolute ids resolve the same from any importer, so the importer is only part of the key for other ids.
const fetched = new Map<string, Promise<FetchResult | string>>();
// Results the parent sent ahead for direct imports, by absolute URL. Each is used at most once, then lives in `fetched`.
const prefetched = new Map<string, FetchResult | string>();
// Resolved ids sent ahead, by resolveKey(id, importer). They hold for the run, so they are kept, not used once.
const prefetchedResolutions = new Map<string, string>();

/** Resolves and fetches modules, reusing worker-local and prefetched results. */
/**
 * request.
 * @param message Message or request payload to process.
 * @returns The value produced by this function.
 */
const request: Parameters<typeof createRuntime>[1] = (message) => {
  if (message.kind === 'resolve') {
    const ahead = prefetchedResolutions.get(resolveKey(message.id, message.importer));

    return ahead !== undefined ? Promise.resolve(ahead) : send(message);
  }
  if (message.kind !== 'fetch') {
    return send(message);
  }

  const absolute = message.id.startsWith('/') || message.id.startsWith('file:') || /^[a-zA-Z]:[\\/]/.test(message.id);
  const key = `${absolute ? '' : (message.importer ?? '')}\0${message.id}\0${message.options ? JSON.stringify(message.options) : 'null'}`;
  let fetchResult = fetched.get(key);

  if (!fetchResult) {
    const ahead =
      absolute && !(message.options as { cached?: boolean } | undefined)?.cached
        ? prefetched.get(message.id)
        : undefined;

    if (ahead !== undefined) {
      prefetched.delete(message.id);
      if (waitStats) {
        waitStats.prefetchUsed++;
      }
    }
    fetchResult = ahead !== undefined ? Promise.resolve(ahead) : send(message);
    fetched.set(key, fetchResult);
    // Drop failed requests from the cache so a later request can retry; the caller owns the original promise.
    void fetchResult.catch(() => fetched.delete(key));
  }

  return fetchResult;
};

/**
 * Starts the worker runtime and serves commands until the parent closes it.
 * @returns The Promise<WorkerCompletion> produced by serve.
 */
async function serve(): Promise<WorkerCompletion> {
  let command = nextCommand();
  const options = await initialized;
  const runtime = options.vm
    ? await (await import('./vm.js')).createSharedRuntime(options, request)
    : await (await import('./file-runtime.js')).createRuntime(options, request);

  try {
    while (true) {
      const task = await command;

      if (task.kind === 'close') {
        return { kind: 'closed' };
      }

      let completion: WorkerCompletion;

      try {
        const started = waitStats ? performance.now() : 0;
        const results = await runtime.run(task.file);
        if (waitStats) {
          waitStats.runMs += performance.now() - started;
        }
        completion = { kind: 'result', results, reusable: !options.isolate };
      } catch (error) {
        return {
          kind: 'result',
          results: [{ name: 'file', status: 'failed', errors: [errorText(error)] }],
          reusable: false,
        };
      }

      if (!completion.reusable) {
        return completion;
      }

      command = nextCommand();
      port.postMessage(completion);
    }
  } finally {
    await runtime.close();
  }
}

try {
  const completion = await serve();

  if (waitStats) {
    writeSync(
      2,
      `[ctr-worker-wait] ${JSON.stringify({ ...waitStats, prefetchUnused: prefetched.size, lifeMs: performance.now() - born })}\n`,
    );
  }
  flushCompileCache();
  port.postMessage(completion);
} catch (error) {
  port.postMessage({ kind: 'error', error: errorText(error) });
} finally {
  port.close();
}
