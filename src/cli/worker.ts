import type { DevEnvironment } from 'vite';
import type { FetchFunctionOptions, FetchResult } from 'vite/module-runner';
import type {
  FetchMessage,
  Response,
  WorkerCommand,
  WorkerCompletion,
  WorkerMessage,
  WorkerOptions,
} from '../runtime/protocol.js';
import { type PrewarmedWorker, spawnWorker } from './prewarm.js';
import { isAbsolute } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { serialize } from 'node:v8';
import { errorText } from './config.js';
import { resolveKey } from '../modules/resolve-key.js';

const runtimeUrl = new URL('../index.js', import.meta.url);
const runtimePath = fileURLToPath(runtimeUrl).replaceAll('\\', '/');

// Ids that fetchModule rejects but the plugin pipeline resolves, mapped to the id to fetch instead.
// Scoped to one environment, so the cache lives exactly as long as that Vite server (one run).
const fallbackIds = new WeakMap<DevEnvironment, Map<string, string>>();
const dropInlineMaps = process.env.CTR_DROP_INLINE_MAPS === '1';
const prefetchBudget = 256;
// Import specifiers as Vite's SSR transform writes them: __vite_ssr_import__("id") and __vite_ssr_dynamic_import__("id").
const importSpecifier = /__vite_ssr_(?:dynamic_)?import__\("([^"\\]+)"/g;
// Plugin resolve results per environment and importer+id (undefined = unresolvable). Lives for one run.
// Stores the promise, not the result: workers start together and ask for the same ids while the first lookup is in flight.
const resolvedIds = new WeakMap<DevEnvironment, Map<string, Promise<string | undefined>>>();

// Set CTR_WORKER_STATS=1 to print parent-side relay counters when the process exits.
const stats = process.env.CTR_WORKER_STATS
  ? {
      fetches: 0,
      fetchBytes: 0,
      inlineMapBytes: 0,
      fallbacks: 0,
      fallbackCacheHits: 0,
      fallbackMs: 0,
      postCount: 0,
      postMs: 0,
      resolves: 0,
      resolveHits: 0,
      fetchMsgs: 0,
      externalized: 0,
      resolveMs: 0,
      prefetched: 0,
      resolveMsgs: 0,
      transportBytes: 0,
    }
  : undefined;
if (stats) {
  process.once('exit', () => console.error(`[ctr-worker-stats] ${JSON.stringify(stats)}`));
}

/**
 * has code.
 * @param value Value being processed.
 * @returns The value is Extract<FetchResult, { code: string | null }> produced by hasCode.
 */
const hasCode = (value: FetchResult): value is Extract<FetchResult, { code: string | null }> =>
  'code' in value && value.code != null && !!value.id;

/**
 * Creates a worker that runs test files and relays Vite module requests to the parent.
 * @param environment Runtime environment to select or configure.
 * @param options Settings that control this operation.
 * @param rewriteHoists Function that rewrites mock hoists in source text.
 * @param prewarmed Already started worker available for reuse.
 * @returns The value returned by this function ({ environment: import("../config.js").Environment; run(file: string): Promise<{ kind: "result"; results: import("../runner/types.js").TestResult[]; reusable: boolean; }>; close(): Promise<void>; }).
 */
export function createFileWorker(
  environment: DevEnvironment,
  options: WorkerOptions,
  rewriteHoists: (code: string, id: string) => Promise<string>,
  prewarmed?: PrewarmedWorker,
) {
  const external = environment.config.resolve.external;
  const worker = options.vm ? spawnWorker(undefined, true) : (prewarmed?.take() ?? spawnWorker());
  let pending: { resolve(value: WorkerCompletion): void; reject(error: Error): void } | undefined;
  let failure: Error | undefined;
  let closed = false;

  /**
   * Rejects the active worker request and stores a permanent worker failure.
   * @param error Thrown value or error being handled.
   * @returns Nothing.
   */
  function fail(error: Error): void {
    failure = error;
    pending?.reject(error);
    pending = undefined;
  }

  /**
   * Sends one command to the worker and awaits its completion response.
   * @param command Worker command to send or handle.
   * @returns The Promise<WorkerCompletion> produced by send.
   */
  function send(command: WorkerCommand): Promise<WorkerCompletion> {
    if (failure) {
      return Promise.reject(failure);
    }
    if (pending) {
      throw new Error('Test worker already has a pending request');
    }

    return new Promise<WorkerCompletion>((resolve, reject) => {
      pending = { resolve, reject };
      worker.postMessage(command);
    });
  }

  // URLs this worker has been sent or has asked for. The worker keeps every result it receives, so each URL goes out once.
  const sent = new Set<string>();
  const sentResolutions = new Set<string>();

  // Prepares one fetch result for the worker: externalizes the runtime and CommonJS files, and hoists mock calls.
  /**
   * Prepares a fetched module for the worker, including runtime externalization and hoisting.
   * @param fetchResult Module fetch result to relay or process.
   * @returns The relayed fetch result.
   */
  async function relay(fetchResult: FetchResult): Promise<FetchResult> {
    if ('file' in fetchResult && fetchResult.file?.replaceAll('\\', '/') === runtimePath) {
      return { externalize: runtimeUrl.href, type: 'module' };
    }
    if ('file' in fetchResult && fetchResult.file && /\.(?:cjs|cts)$/.test(fetchResult.file)) {
      return { externalize: pathToFileURL(fetchResult.file).href, type: 'commonjs' };
    }
    if (!('code' in fetchResult) || fetchResult.code == null) {
      return fetchResult;
    }

    let relayed = fetchResult;
    const rewrittenCode = await rewriteHoists(fetchResult.code, fetchResult.id);

    if (rewrittenCode !== fetchResult.code) {
      relayed = { ...fetchResult, code: rewrittenCode };
    }
    // EXPERIMENT (CTR_DROP_INLINE_MAPS=1): strip the inline source map from the relayed code.
    if (dropInlineMaps) {
      const mapStart = relayed.code.lastIndexOf('//# sourceMappingURL=data:');
      if (mapStart >= 0) {
        relayed = { ...relayed, code: relayed.code.slice(0, mapStart) };
      }
    }
    if (stats) {
      stats.fetches++;
      stats.fetchBytes += relayed.code.length;
      const mapStart = relayed.code.lastIndexOf('//# sourceMappingURL=data:');
      if (mapStart >= 0) {
        stats.inlineMapBytes += relayed.code.length - mapStart;
      }
    }

    return relayed;
  }

  // Plugin resolve results per importer+id (undefined = unresolvable), shared by resolve requests and the prefetch.
  // Stores the promise, so lookups that are in flight are shared too.
  /**
   * Resolves a module ID once per importer and shares any in-flight lookup.
   * @param id Module identifier or specifier being processed.
   * @param importer Module that requested the import or resolution.
   * @returns The Promise<string | undefined> produced by resolveLookup.
   */
  function resolveLookup(id: string, importer: string | undefined): Promise<string | undefined> {
    const key = resolveKey(id, importer);
    let resolvedLookups = resolvedIds.get(environment);

    if (!resolvedLookups) {
      resolvedIds.set(environment, (resolvedLookups = new Map()));
    }
    const known = resolvedLookups.get(key);

    if (known) {
      if (stats) {
        stats.resolveHits++;
      }

      return known;
    }
    const started = stats ? performance.now() : 0;
    const lookup = environment.pluginContainer.resolveId(id, importer).then((resolved) => {
      if (stats) {
        stats.resolves++;
        stats.resolveMs += performance.now() - started;
      }

      return resolved?.id;
    });

    // A failed lookup is not cached, so the next request retries it; callers observe the original promise.
    void lookup.catch(() => resolvedLookups.delete(key));
    resolvedLookups.set(key, lookup);

    return lookup;
  }

  // Walks the import graph below a module the worker has just received, one level at a time, and posts each level as soon
  // as it is ready. The worker then answers its next requests from memory. Runs after the reply, never delays it, and only
  // asks for uncached code: a cache marker would not be correct here. Each URL and specifier goes to a worker once.
  /**
   * Prefetches reachable module code and resolutions after replying to the worker.
   * @param options Settings that control this operation.
   * @param root Project root directory used for resolving files.
   * @returns The Promise<void> produced by prefetchImports.
   */
  async function prefetchImports(options: FetchFunctionOptions | undefined, root: FetchResult): Promise<void> {
    let frontier: FetchResult[] = [root];
    let budget = prefetchBudget;

    while (frontier.length && budget > 0 && !closed && !failure) {
      const resolving: Promise<[string, string] | undefined>[] = [];
      const urls: [string, string][] = [];

      for (const parent of frontier) {
        if (!hasCode(parent)) {
          continue;
        }
        const importer = parent.file || parent.id;

        const specifiers = new Set<string>();

        for (const match of parent.code.matchAll(importSpecifier)) {
          specifiers.add(match[1]);
        }

        for (const id of specifiers) {
          const key = resolveKey(id, importer);

          if (sentResolutions.has(key)) {
            continue;
          }
          sentResolutions.add(key);
          resolving.push(
            resolveLookup(id, importer).then(
              (resolved) => (resolved === undefined ? undefined : [key, resolved]),
              () => {
                sentResolutions.delete(key);

                return undefined;
              },
            ),
          );
        }

        const node = environment.moduleGraph.getModuleById(parent.id);

        if (!node) {
          continue;
        }
        for (const child of node.importedModules) {
          if (urls.length >= budget) {
            break;
          }
          if (!child.url.startsWith('/') || sent.has(child.url)) {
            continue;
          }
          sent.add(child.url);
          urls.push([child.url, parent.id]);
        }
      }
      budget -= urls.length;

      const fetchOptions = { ...options, cached: false };
      const fetched = await Promise.all(
        urls.map(([url, importer]) =>
          environment.fetchModule(url, importer, fetchOptions).then(
            async (value): Promise<[string, FetchResult]> => [url, await relay(value)],
            () => {
              sent.delete(url);

              return undefined;
            },
          ),
        ),
      );
      const entries = fetched.filter((entry): entry is [string, FetchResult] => entry !== undefined);
      const resolutions = (await Promise.all(resolving)).filter(
        (entry): entry is [string, string] => entry !== undefined,
      );

      frontier = [];
      for (const [, value] of entries) {
        if (hasCode(value)) {
          frontier.push(value);
        }
      }
      if ((!entries.length && !resolutions.length) || closed || failure) {
        continue;
      }
      const message = { kind: 'prefetch', entries, resolutions } as const;
      if (stats) {
        stats.prefetched += entries.length + resolutions.length;
        stats.transportBytes += serialize(message).byteLength;
      }
      worker.postMessage(message);
    }
  }

  /**
   * Fetches and relays one module, retrying plugin-resolved IDs when needed.
   * @param message Message or request payload to process.
   * @returns The Promise<FetchResult> produced by fetchModule.
   */
  async function fetchModule(message: Pick<FetchMessage, 'id' | 'importer' | 'options'>): Promise<FetchResult> {
    let value: FetchResult;
    if (message.id === 'custom-test-runner' || (options.vitestAlias && message.id === 'vitest')) {
      value = { externalize: runtimeUrl.href, type: 'module' };
    } else if (
      message.id.startsWith('file://') &&
      ((Array.isArray(external) && external.includes(message.id)) ||
        (options.vitestAlias && new URL(message.id).pathname.endsWith('.mjs')))
    ) {
      // Explicit native entry points do not need an SSR transform.
      value = { externalize: message.id, type: 'module' };
    } else {
      const key = `${message.importer ?? ''}\0${message.id}`;
      let known = fallbackIds.get(environment);

      if (!known) {
        fallbackIds.set(environment, (known = new Map()));
      }
      const cachedId = known.get(key);

      if (cachedId !== undefined) {
        // Skip the fetch that is known to fail for this importer and id.
        if (stats) {
          stats.fallbackCacheHits++;
        }
        value = await environment.fetchModule(cachedId, message.importer, message.options);
      } else {
        try {
          value = await environment.fetchModule(message.id, message.importer, message.options);
        } catch (error) {
          const started = stats ? performance.now() : 0;
          // Vite's fetchModule resolves bare specifiers with plain Node resolution and skips
          // plugins. A plugin-resolved id (a deep lucide-react icon path, a tsconfig/alias path,
          // or a virtual id such as `lucide:x`) is fetched by its resolved form instead.
          const resolved = /^(\.{1,2}\/|\/|file:|\0|[a-zA-Z]:[\\/])/.test(message.id)
            ? undefined
            : await environment.pluginContainer.resolveId(message.id, message.importer);
          if (!resolved?.id || resolved.id === message.id) {
            throw error;
          }
          // Vite treats `/@id/...` as a plugin id, so virtual ids (including \0 ones) are fetched in that form.
          const fetchId = isAbsolute(resolved.id) ? resolved.id : `/@id/${resolved.id.replaceAll('\0', '__x00__')}`;
          known.set(key, fetchId);
          if (stats) {
            stats.fallbacks++;
            stats.fallbackMs += performance.now() - started;
          }
          value = await environment.fetchModule(fetchId, message.importer, message.options);
        }
      }
    }
    return relay(value);
  }

  async function handleWorkerMessage(message: WorkerMessage): Promise<void> {
    if (message.kind === 'error') {
      fail(new Error(message.error));

      return;
    }
    if (message.kind === 'result' || message.kind === 'closed') {
      closed = message.kind === 'closed' || !message.reusable;
      const request = pending;

      pending = undefined;
      request?.resolve(message);

      return;
    }

    let response: Response;
    let prefetchFrom: { options: FetchFunctionOptions | undefined; value: FetchResult } | undefined;

    try {
      let value: FetchResult | string | undefined;

      if (message.kind === 'fetch') {
        if (stats) {
          stats.fetchMsgs++;
        }
        if (message.id.startsWith('/')) {
          sent.add(message.id);
        }
        value = await fetchModule(message);
        if (stats && 'externalize' in value) {
          stats.externalized++;
        }
        prefetchFrom = { options: message.options, value };
      } else {
        if (stats) {
          stats.resolveMsgs++;
        }
        value = await resolveLookup(message.id, message.importer);
      }
      if (value === undefined && message.kind === 'resolve') {
        throw new Error(`Cannot resolve "${message.id}" from "${message.importer}"`);
      }
      if (value === undefined) {
        throw new Error(`Cannot load "${message.id}"`);
      }

      response = { kind: 'response', sequence: message.sequence, value };
    } catch (error) {
      response = { kind: 'response', sequence: message.sequence, error: errorText(error) };
    }

    if (!closed && !failure) {
      const started = stats ? performance.now() : 0;

      if (stats) {
        stats.transportBytes += serialize(response).byteLength;
      }
      worker.postMessage(response);
      // Prefetching is opportunistic and must not hold up the response; failures are safe to ignore.
      if (prefetchFrom) {
        void prefetchImports(prefetchFrom.options, prefetchFrom.value).catch(() => {});
      }
      if (stats) {
        stats.postCount++;
        stats.postMs += performance.now() - started;
      }
    }
  }

  worker.on('message', (message: WorkerMessage) => {
    // EventEmitter does not await async listeners; handle messages independently and fail the worker on unexpected errors.
    void handleWorkerMessage(message).catch((error: unknown) => fail(new Error(errorText(error))));
  });
  worker.postMessage({ kind: 'init', options });
  worker.on('error', fail);
  worker.on('exit', (code) => {
    if (!closed && !failure) {
      fail(new Error(`Test worker exited before completing its request (${code})`));
    }
  });

  return {
    environment: options.environment,
    /**
     * run.
     * @param file Test or configuration file path being processed.
     * @returns The value returned by this function (Promise<{ kind: "result"; results: import("../runner/types.js").TestResult[]; reusable: boolean; }>).
     */
    async run(file: string) {
      const result = await send({ kind: 'run', file });

      if (result.kind !== 'result') {
        throw new Error(`Worker closed before reporting tests: ${file}`);
      }

      return result;
    },
    async close() {
      try {
        if (!failure && !closed) {
          await send({ kind: 'close' });
        }
      } finally {
        await worker.terminate();
      }
    },
  };
}
