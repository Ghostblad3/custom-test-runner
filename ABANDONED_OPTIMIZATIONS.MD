# Abandoned optimizations

## Compiled module wrapper cache

Experimented on 2026-12-30. An instrumented React app run showed that each reused worker evaluated the setup file about 120 times. The prototype added a per-worker, 32-entry least-recently-used cache of compiled module wrappers, keyed by module ID and checked against transformed source. It still executed the wrapper on every evaluation, so setup hooks continued to run. The prototype was removed because it did not demonstrate a consistent end-to-end gain; this does not rule out other compilation optimizations.

Wall-clock seconds, three sequential samples per build. All runs passed 1,835 tests with no failures, skips, or todos.

| Workload | Baseline | Compiled wrapper cache | Baseline median | Cache median |
| --- | --- | --- | ---: | ---: |
| react-app | 7.28, 7.20, 7.28 | 7.45, 7.28, 7.36 | 7.28 | 7.36 |
| react-app-heavy-barrelled | 9.41, 9.12, 9.53 | 9.07, 9.40, 9.26 | 9.41 | 9.26 |

Runs used Node 26.15.0, the apps' compile-cache preload and `isolate: false` configuration, and the default limit of eight workers. Builds were compared in A/B, B/A, A/B order within each workload; runs did not overlap. The app caches and scheduling history were not cleared, and OS caches were not controlled. The small differences and three samples do not establish a meaningful speedup. The benchmark checked exit status and summary counts, not individual test identities.

## Lazy barrel imports

Experimented on 2026-12-29. The prototype let a project opt an explicit named re-export barrel into loading only the branches used by static named imports. It required import analysis, extra module resolution and routing, and conservative fallback for unsupported imports and mocks.

A follow-up experiment deferred parsing import declarations until Vite's module graph showed that a module depended on a configured barrel. This reduced the apparent overhead in apps without that barrel, but did not show a clear improvement on the app that actually used it. The prototype and follow-up were removed; these measurements are not proof that every lazy barrel strategy is ineffective.

### Results

Wall-clock seconds, two runs per cell. Existing and deferred columns enable the prototype with `src/barrel-components/index.ts` configured. Only the heavy-barrelled app has and imports that barrel; the other two measure overhead with the configured barrel absent. All runs passed 1,835 tests.

| App | Cache | Lazy barrels off | Existing prototype | Deferred parsing |
| --- | --- | --- | --- | --- |
| react-app | Cold | 8.44, 7.60 | 8.33, 8.01 | 7.57, 8.28 |
| react-app | Warm | 6.90, 7.79 | 8.03, 7.79 | 7.10, 6.94 |
| react-app-global-mui-mocks | Cold | 4.74, 4.47 | 4.63, 4.46 | 4.21, 4.13 |
| react-app-global-mui-mocks | Warm | 4.01, 3.81 | 4.08, 4.37 | 3.99, 3.78 |
| react-app-heavy-barrelled | Cold | 9.95, 9.25 | 9.29, 9.02 | 9.37, 9.30 |
| react-app-heavy-barrelled | Warm | 9.24, 8.71 | 8.56, 8.88 | 8.62, 8.82 |

The heavy app's full suite exercises many barrel branches, so its result does not necessarily predict smaller test selections. Cold means the app's Node compile cache was cleared immediately before the run; warm means the next run reused that cache. OS filesystem caches were not cleared. Runs used the apps' compile-cache preload, `isolate: false`, and disabled scheduling history. Runs were sequential, with prototype measurements preceding deferred-parsing measurements; two samples and run-to-run variation make small differences inconclusive.

## Per-file VM, barrel routing, and module transport prototypes

The barrel and transport prototypes were evaluated against performance gates of 20% and one second saved; both were subsequently removed. See the lazy barrel imports section above for later results. The per-file VM experiment also targeted a 2× speedup and peak RSS below 1.5× the fresh-worker baseline on the base React app.

Benchmarks used Linux x64, Node 26.15.0, GNU `time`, four workers, and disposable copies of the three React apps installed with `npm ci`. CPU is user plus system time. React cold samples used a new Node compiled-code cache and a cleared Vite optimizer cache. Warm samples reused each mode's Node cache after an untimed run. DOM bundles were already built. Before each shared-worker sample, the saved file durations were removed so both modes used the same file assignment. Vite's runner transforms are process-local. Checkouts and lockfiles in the repository were left intact.

### Per-file VM isolation

The initial matched React subset selected 90 files by the `Ghost` path filter. Both modes passed the same 165 tests. This was a screening pair.

| Workload and mode | Wall s | CPU s | Peak RSS MiB |
| --- | ---: | ---: | ---: |
| React base, fresh workers | 330.84 | 1,933.21 | 1,148 |
| React base, per-file VM | 265.41 | 1,272.02 | 1,794 |
| React base subset, fresh workers | 28.66 | 155.42 | 1,149 |
| React base subset, per-file VM | 25.69 | 115.63 | 2,322 |
| VueUse unit, fresh workers | 21.18 | 91.61 | 976 |
| VueUse unit, per-file VM | 12.29 | 63.05 | 3,253 |

The full React screening pair matched all 1,835 test identities and outcomes with exit 0. VM isolation saved 19.8% of wall time and reached 1.56× the fresh-worker peak RSS. The subset saved 10.4% and reached 2.02× peak RSS. VueUse unit saved 42.0% and reached 3.33× peak RSS. The per-file VM option was removed after the screening runs. The remaining per-file VM runs were stopped.

### Opted-in named re-exports

Five alternating samples per cache condition on the complete heavy-barrel app passed the same 1,835 cases with exit 0. The sample used the first routing prototype and the app's configured shared-worker mode. Values are median [min–max].

| Cache and mode | Wall s | CPU s | Peak RSS MiB |
| --- | ---: | ---: | ---: |
| Warm, ordinary imports | 7.61 [7.21–7.90] | 33.80 [32.63–35.38] | 1,250 [1,234–1,306] |
| Warm, routed named imports | 7.95 [7.84–10.69] | 32.49 [32.17–32.93] | 1,292 [1,250–1,333] |
| Cold, ordinary imports | 10.66 [7.45–11.10] | 34.80 [33.61–36.35] | 1,286 [1,273–1,293] |
| Cold, routed named imports | 8.16 [8.10–8.36] | 33.68 [33.30–34.38] | 1,297 [1,270–1,319] |

A separate instrumented pair reduced Vite-transformed modules from 3,003 to 2,625 and worker evaluations from 7,004 to 3,974. The warm median regressed 4.5%. The cold wall improvement was sensitive to roughly three-second wall spikes in the ordinary-import samples. CPU fell by approximately one second in both cache conditions.

### Static module batches

The transport probes measure the union of each worker's outstanding request intervals. This can include time spent on other work. Divide the worker sums by the worker count only as a screening estimate when evaluating room for savings.

| Configured workload | Wall s | Requests | Worker seconds with a request pending |
| --- | ---: | ---: | ---: |
| React base, shared | 5.83 | 6,523 | 6.02 |
| React global MUI mocks, shared | 4.34 | 6,535 | 6.12 |
| React heavy barrel, shared | 10.46 | 16,743 | 10.12 |
| VueUse unit, fresh | 21.51 | 19,327 | 7.22 |

The React base and global MUI mocks probes justified a prototype. VueUse unit remained a control. The prototype was subsequently removed; the on-demand and existing prefetch paths remain available.

Five alternating samples per cache condition on the complete global MUI mocks app passed the same 1,835 cases with exit 0. Values are median [min–max].

| Cache and mode | Wall s | CPU s | Peak RSS MiB |
| --- | ---: | ---: | ---: |
| Warm, existing prefetch | 3.70 [3.65–7.39] | 15.20 [14.92–15.65] | 829 [818–837] |
| Warm, with static batches | 3.75 [3.54–7.29] | 15.11 [14.33–15.45] | 831 [818–836] |
| Cold, existing prefetch | 3.79 [3.57–7.31] | 14.95 [14.09–15.37] | 899 [896–911] |
| Cold, with static batches | 3.71 [3.67–3.83] | 14.89 [14.59–15.21] | 901 [890–905] |

In the instrumented pair, batching eliminated 1,991 of 6,534 requests. All 1,992 staged module results were consumed. The batches added 535,958 serialized bytes and total estimated transport grew from 10,737,856 to 10,922,615 bytes. Outstanding-request time fell from 6.38 to 5.97 worker-seconds. The decrease did not translate into the required wall-time gain.

### Compatibility

At four workers the candidate's default mode, batching mode, and the removed per-file VM prototype each matched the baseline test identities, outcomes, and exit codes on React Query, Vue reactivity, Zustand, Zod, Vite, VueUse unit, VueUse server, and standalone Zod `error.test.ts`. The prototype used fresh-worker fallback for Vite's explicit native configuration. A 36-file Node fixture completed with one, four, and eight workers, with and without batching. The CLI coverage includes aliases and live bindings, source maps, and mocked imports.


## Speculative spare workers and increased concurrency

**Conclusion:** increasing worker count does not remove per-file startup costs, and the spare-worker experiment measured below made high-concurrency runs substantially worse. The spare-worker pipeline has now been removed; isolation defaults are unchanged. The original measurements below predate removal: "current/spare" refers to the experimental build, not the updated scheduler.

The checkout was based on `2517bc6`, with existing local changes to `src/cli/execution.ts`, `src/environment.ts`, `package.json`, and `benchmarks/define.mjs`. In particular, the local execution change creates one spare worker per active pool slot. All current-build measurements below include that change. The comparison build copied the current compiled runner and replaced **only** execution scheduling with the compiled version from `HEAD`; the environment change remained identical.

### Controlled overhead workload

The new [scaling benchmark](./benchmarks/scaling.mjs) generates trivial TypeScript tests, runs each configuration three times in fresh processes, alternates scenario order, and requires exactly the expected passed/failed/skipped/todo counts. Each invocation gets a fresh Node compile-cache directory. A preliminary run warms the shared DOM bundle; OS caches are not cleared. Runs never overlap. Hardware exposes 16 logical CPUs under a hypervisor; it is a shared environment, not an exclusive benchmark host.

For 32 files, each containing one tiny passing test:

| Environment | Workers | Isolated wall (s) | Isolated CPU (s) | Isolated RSS (MiB) | Reused-worker wall (s) |
| --- | ---: | ---: | ---: | ---: | ---: |
| Node | 1 | 1.47 | 3.30 | 181 | 0.39 |
| Node | 2 | 0.98 | 3.92 | 227 | 0.37 |
| Node | 4 | 0.91 | 5.69 | 301 | 0.38 |
| Node | 8 | 1.17 | 7.69 | 445 | 0.50 |
| jsdom | 1 | 5.23 | 13.61 | 348 | 0.58 |
| jsdom | 2 | 3.60 | 17.59 | 557 | 0.59 |
| jsdom | 4 | 3.38 | 26.59 | 1014 | 0.69 |
| jsdom | 8 | 4.43 | 36.01 | 1873 | 1.01 |

Values are medians; CPU is user + system time across the process and its threads, not wall time. RSS includes the parent and worker threads, not separate per-worker measurements. One jsdom/4-worker isolated sample took 6.21 s (other samples 3.17 and 3.38 s), illustrating host noise.

Going from four to eight workers made these workloads about 30% slower, while increasing CPU work and memory. With only one Node test file, wall time stayed around 0.28-0.30 s regardless of the worker limit: there is a fixed startup floor and no additional file-level parallelism.

A separate three-sample batch without spare workers reduced the 8-worker Node workload from 1.17 to 0.88 s, and jsdom from 4.43 to 2.93 s. jsdom peak RSS fell from 1873 to 1064 MiB. Those synthetic before/after batches were not interleaved; the real-suite comparisons below were.

### Real-suite confirmation

Three samples per configuration, alternating scenario order between samples. The existing React Query and Vue reactivity compatibility configs were wrapped only to select isolation. Fresh compile caches, matching workload roots and dependencies, no profiling or preload instrumentation in timed runs. No new Vitest measurements were taken.

| Suite | Workers | Current/spare wall (s) | No-spare wall (s) | Current CPU (s) | No-spare CPU (s) | Current RSS (MiB) | No-spare RSS (MiB) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| React Query | 4 | 6.83 | 7.05 | 45.39 | 36.17 | 1747 | 1250 |
| React Query | 8 | 12.17 | 6.87 | 77.87 | 54.58 | 2969 | 1978 |
| Vue reactivity | 4 | 1.65 | 1.72 | 6.77 | 5.74 | 609 | 526 |
| Vue reactivity | 8 | 2.00 | 1.63 | 9.87 | 7.46 | 754 | 604 |

All isolated runs passed with identical counts: React Query 449/0/0/0; Vue reactivity 487/0/4/0. At eight workers, removing the spare pipeline cut median React Query wall time by 44% and peak RSS by 33%. Current React Query samples ranged from 9.35 to 12.52 s; the no-spare samples ranged from 6.47 to 7.08 s. At four workers, the small wall-time differences do not establish a useful benefit from prefetching, while CPU and memory costs still increase.

A separate instrumented React Query run counted the workers:

| Scheduling | Peak live workers | Workers created for 24 files | Workers never given a file |
| --- | ---: | ---: | ---: |
| Current/spare, maxWorkers=8 | 16 | 31 | 7 |
| No-spare, maxWorkers=8 | 8 | 24 | 0 |

Both probe runs passed all 449 tests and handled exactly 3,807 module-fetch messages. The parent event loop was active for about 28% and 24% of elapsed event-loop time respectively. This is not a CPU profile, but it does not support a continuously saturated parent event loop as the main explanation for this regression.

### Why it happens

1. The experimental [execution scheduler](./src/cli/execution.ts) bounded active file slots, not all live workers. Each slot started a spare immediately after starting its current file. Spares initialized the runner and DOM while active workers needed CPU. Because spares did not reserve a next file, other slots could consume the remaining queue and leave expensive, unused workers to close. The updated scheduler creates a worker only for a claimed file and awaits closure before replacing it.
2. [Worker execution](./src/worker.ts) sets `reusable = !options.isolate`. Default isolation therefore pays for a new V8 isolate, runner imports, module loading, and environment setup per file. The compile cache and DOM bundle reduce parts of this work, but do not reuse evaluated modules or DOM instances across isolates.
3. Parallelism is across files; [test execution](./src/runner/execution.ts) awaits tests within each file sequentially. More workers cannot accelerate one long file. [Discovery](./src/cli/files.ts) sorts paths alphabetically, so a long file scheduled late can also create a tail. Scheduling changes were not measured in this investigation.
4. More parallel startup increases total CPU cost, not just memory. Even without spares, React Query's four-to-eight-worker comparison barely improved wall time (7.05 to 6.87 s), while CPU rose from 36.17 to 54.58 s. Removing the regression does not make scaling linear.

### Can worker reuse provide a large speedup?

The synthetic jsdom workload at four workers fell from 3.38 to 0.69 s with `isolate: false`, showing that avoiding per-file initialization has much more potential than optimizing assertion loops. This is a deliberately overhead-heavy case, not a promised application speedup.

**Do not switch the default to `isolate: false`.** React Query's four-worker non-isolated runs took 3.22-3.40 s, but two of three failed with 448 passed / 1 failed. The failure was `useInfiniteQuery > should only refetch the first page when initialData is provided`, reporting a React root created inside a React act environment. No speedup is claimed for this failing configuration. At eight workers, all three non-isolated runs passed (median 4.53 s), but that does not establish safety across worker counts or scheduling orders.

Vue reactivity passed all three non-isolated samples at each worker count (median 1.28 s at four, 1.45 s at eight), but the contract still changes: globals, DOM, and cached dependencies are shared. Resetting test registrations alone is not equivalent to fresh-worker isolation.

### Recommended next steps

1. **Done:** remove the unbounded spare-worker pipeline. Retain the single startup-prewarmed DOM worker, which is consumed by the bounded pool, and preserve per-file isolation. Regression tests instrument actual worker creation, file dispatch, and exit to check peak live workers, exactly one worker per isolated file, no unused workers, and complete shutdown. The tests cover Node at one and four workers, jsdom at eight, and a single jsdom file with an eight-worker limit.
2. Select worker count from representative workloads, not logical CPU count alone. Four workers was a better measured choice than eight for the experimental DOM-heavy build; removing spares does not establish a universal best worker count.
3. For larger gains under default isolation, reduce per-file runtime/dependency initialization, or prototype reusable execution contexts with an explicit isolation contract. A new context must correctly reset globals, native and transformed module state, mocks, timers, environment state, and setup hooks; an `isolate: false` toggle is not that implementation.
4. Keep microbenchmark and real-suite results separate. Require passing counts at multiple worker counts before accepting any apparent speedup.

Reproduce the overhead matrix after `pnpm build`:

```sh
node benchmarks/scaling.mjs --files 1,32 --workers 1,2,4,8 --samples 3 --output /tmp/scaling-node.json
node benchmarks/scaling.mjs --files 32 --workers 1,2,4,8 --samples 3 --environment jsdom --output /tmp/scaling-jsdom.json
```

`--cli /path/to/package/dist/cli.js` selects another built runner package with the same layout and exports. The fixture uses that package's API as well as its CLI, avoiding accidental mixing of two runner instances.

### Verification after removing spare workers

The build and focused CLI tests pass, including worker limits, default isolation, opt-in reuse, environment switching, and React rendering in both DOM environments. Before removal, the new worker probe failed with peaks of 2, 8, and 16 live workers for limits of 1, 4, and 8. After removal, every probe stays within its limit, creates exactly one worker per isolated file, dispatches each file once, and exits with no live workers. The single-file DOM probe also passes with an eight-worker limit.

Fresh measurements on the updated build, with three samples per configuration and fresh compile caches:

| Workload | Workers | Isolated wall median (range), s | CPU median, s | RSS median, MiB |
| --- | ---: | ---: | ---: | ---: |
| 32 tiny jsdom files | 4 | 3.41 (3.39-3.48) | 16.95 | 577 |
| 32 tiny jsdom files | 8 | 2.92 (2.70-3.07) | 23.06 | 988 |
| React Query | 4 | 10.86 (8.35-11.31) | 42.67 | 1208 |
| React Query | 8 | 7.44 (7.36-7.54) | 58.63 | 1925 |

The synthetic run used the scaling benchmark with `--files 32 --workers 4,8 --samples 3 --environment jsdom`. React Query used the existing TanStack compatibility config, default isolation, and worker order 4, 8, 8, 4, 4, 8. Every run passed its exact expected counts: 32/0/0/0 and 449/0/0/0 respectively. Workload invocations did not overlap.

Eight workers were faster in this batch but consumed more CPU and memory. These are post-change checks, not a new paired before/after experiment; do not infer a fresh percentage improvement from the earlier spare-worker measurements. The shared host and the spread in four-worker React Query timings reinforce the need to benchmark representative workloads rather than change the default worker count. No isolation or worker-count default was changed, and further per-file initialization optimizations remain future work.


## Direct DOM bundle loading experiment

To test whether ESM interop was the main cost, a temporary build loaded only the cached CommonJS DOM bundle with `createRequire` instead of dynamic import. Uninstrumented four-worker wall times in seconds, three fresh-cache runs per build in A/B, B/A, A/B order:

| Workload | Current import (A) | Direct require (B) |
| --- | --- | --- |
| 24 tiny jsdom files | 2.57, 2.53, 2.57 | 2.41, 2.51, 2.47 |
| React Query | 7.92, 8.18, 8.05 | 10.91, 7.88, 10.88 |

All runs passed exactly 24 or 449 tests with no failures, skips or todos. The small synthetic improvement did not carry over reliably to React Query, so direct loading alone was not adopted at this stage.


## Compatibility-sensitive optimizations

Shared Jest imports bundled at build time reduced median Zod wall time from 14.665 s to 12.41 s over 20 alternating runs, but failed the V8 fast-properties assertion in all 10 bundled runs; all 10 unbundled runs passed. A subsequent Chai-based implementation also failed that assertion in one full run, so the Jest bundle timings do not establish its performance. Removing Acorn from the legacy snapshot reader also caused that assertion to fail.

Omitting inline source maps from executable module strings improved a synthetic evaluator workload but failed the Zod fast-properties assertion and did not establish an upstream wall-time improvement; it was removed. Original VM isolation runs also had failures on Vue reactivity, Zod, Vite, and VueUse unit. Later full-suite runs matched counts, but standalone Zod `error.test.ts` still failed its fast-properties assertion in VM mode.

## Experiments without a demonstrated end-to-end gain

Disabling speculative module prefetch while keeping Vite test-file warmup raised median wall time from 1.09 to 1.28 s for Vue reactivity, 1.66 to 1.80 s for Vite, and 1.69 to 1.73 s for Zustand over five samples. Vite peak RSS fell from 675 to 620 MiB. Prefetch remained enabled.

An evaluator and module-loading change improved a synthetic evaluation benchmark by 11.2% and reduced Zod CPU by 4.2%, but five alternating end-to-end Zod runs showed essentially unchanged median wall time (23.16 to 23.23 s). The combined hoist candidate scan improved a source microbenchmark by approximately 28%, but its end-to-end wall-time effect was not established. These findings do not imply that either retained change was abandoned.
