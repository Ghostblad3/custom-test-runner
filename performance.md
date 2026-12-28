# Performance investigation

## Vitest vs fresh workers vs VM isolation (2026-12-20, Vite VM rerun 2026-12-21)

**All seven selected suites matched Vitest in VM isolation.** Vite now runs in per-file VMs with native interop enabled. VueUse unit showed the largest wall-time reduction versus fresh workers (59.3%), at a cost of 1,142 MiB more peak RSS. On clean Zod, VM isolation reduced median wall time by 10.6% but more than doubled peak RSS. Keep fresh workers as the default where memory is limited.

### Median wall time and peak memory

Each cell is **wall seconds / peak RSS in MiB**, with the two medians calculated independently. Counts are passed/failed/skipped/todo. All three samples per cell matched the listed counts.

| Suite | Vitest | Custom: fresh workers | Custom: VM requested | Counts | Execution |
| --- | ---: | ---: | ---: | --- | --- |
| React Query | 8.99 / 253.1 | 8.36 / 1159.4 | 5.74 / 1659.4 | 449/0/0/0 | VM |
| Vue reactivity | 2.31 / 394.2 | 1.72 / 487.7 | 1.68 / 605.0 | 487/0/4/0 | VM |
| Zustand | 3.78 / 171.1 | 2.56 / 696.9 | 1.75 / 844.9 | 289/0/0/0 | VM |
| Zod | 21.66 / 394.9 | 12.25 / 1083.5 | 10.95 / 2451.1 | 2898/0/0/0 | VM |
| Vite | 2.14 / 263.6 | 2.99 / 606.5 | 2.34 / 630.6 | 161/0/0/0 | VM (`vmNative`) |
| VueUse server | 0.78 / 177.0 | 0.76 / 251.2 | 0.84 / 257.0 | 2/0/0/0 | VM |
| VueUse unit | 34.27 / 261.0 | 26.12 / 994.6 | 10.63 / 2136.6 | 964/0/1/1 | VM |

### VM rerun and limitations

The December 20 Vite rerun used fresh workers despite requesting VM isolation (2.73 s / 610.7 MiB). The December 21 rerun uses the [Vite VM config](./benchmarks/vite.vm.compat.mts), which opts into native interop while keeping a separate VM for each test file. All three samples passed 161 tests, with no fallbacks.

The following counts are from the **original failed runs**, excluded from the medians:

| Suite | VM counts in run order | First reported failure |
| --- | --- | --- |
| Vue reactivity | 445/4/0/0; 445/4/0/0; 375/4/4/0 | `collections/WeakSet.spec.ts` (file) |
| Zod | 2797/12/0/0; 2730/13/0/0; 2749/13/0/0 | `codec-examples.test.ts` > `utf8ToBytes codec` |
| Vite | 7/6/0/0 in every run | `bundledDevRunner.spec.ts` (file) |
| VueUse unit | 961/3/1/1; 962/2/1/1; 962/2/1/1 | `onLongPress` > `should trigger onMouseUp when pointer is released` |

### Method and individual wall times

Three serial rounds per batch, four workers maximum, Node v26.15.0 on Linux/x64. A temporary adaptation of [the upstream harness](./benchmarks/upstream.mts) wrapped the same custom configs with `test.isolate: true` or `'vm'`. Vitest kept its upstream configuration, including `isolate: false` for Vite. The normal two-runner benchmark does not reproduce this ordering or override.

- Original batch (21:48–21:57): each round ran all seven suites with Vitest, then fresh workers, then VM isolation.
- Follow-up (22:07–22:11): each round ran clean Zod with Vitest and fresh workers, then requested VM isolation for Vue reactivity, Zod, Vite and VueUse unit, in that order. These 18 measurements replaced the corresponding original samples. Other cells retain the original measurements, so small differences across batches may reflect system load.
- December 21: reran only the Vite VM column with the same test selection, Node version, worker limit, and fresh compile cache per invocation. The Vite Vitest and fresh-worker columns are still from December 20.

Each invocation used a fresh Node compile cache; OS caches were not cleared. Fixed order may favor later runs. GNU time reports the largest process's peak RSS, not the sum across child processes; worker threads share one process. Compare memory across different worker models with caution.

| Suite (revision, Vitest version) | Vitest (s) | Fresh workers (s) | VM requested (s) |
| --- | --- | --- | --- |
| React Query (`40991b1`, 5.0.5) | 8.21, 10.70, 8.99 | 8.36, 10.98, 7.55 | 6.02, 5.74, 5.09 |
| Vue reactivity (`c4718f1`, 4.1.12) | 2.31, 5.28, 2.07 | 1.72, 1.75, 1.62 | 1.68, 1.60, 1.71 |
| Zustand (`e76346b`, 5.1.0) | 4.12, 3.78, 3.20 | 6.94, 2.56, 2.36 | 1.87, 1.75, 1.65 |
| Zod (`e330964`, 4.1.5) | 21.99, 21.66, 18.01 | 12.25, 12.23, 15.01 | 14.39, 10.89, 10.95 |
| Vite (`e89f649`, 5.1.2) | 2.26, 2.14, 1.89 | 2.99, 2.65, 5.58 | 2.45, 2.34, 2.30 |
| VueUse server (`51bd204`, 5.1.0) | 1.02, 0.78, 0.77 | 0.92, 0.74, 0.76 | 0.90, 0.84, 0.77 |
| VueUse unit (`51bd204`, 5.1.0) | 34.27, 35.24, 33.46 | 28.87, 26.12, 21.74 | 10.63, 12.92, 10.30 |

**Zod caveat:** All nine replacement measurements used clean `e330964`, unlike the original modified checkout. All full-suite runs passed, but the V8 fast-properties assertion still failed when running `error.test.ts` alone in VM mode.

## Benchmark suite rerun (2026-12-21)

Ran `pnpm benchmark:upstream --samples 3 --workers 4` on 2026-12-21 against the working tree, which includes uncommitted changes under `src/`. The upstream checkouts were at the revisions listed in the report. The report is in [BENCHMARKS.md](./BENCHMARKS.md), which also has the individual samples.

| Suite | Vitest wall median (s) | Custom wall median (s) | Vitest / custom wall | Vitest RSS (MiB) | Custom RSS (MiB) | Parity |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| React Query | 6.81 | 6.89 | 0.99x | 253.3 | 1151.9 | match |
| Vue reactivity | 1.63 | 1.43 | 1.14x | 491.4 | 484.7 | match |
| Zustand | 2.76 | 2.23 | 1.24x | 175.2 | 703.4 | match |
| Zod | 16.11 | 10.72 | 1.50x | 395.8 | 1109.1 | match |
| Vite | 1.62 | 2.47 | 0.66x | 265.7 | 601.1 | match |
| VueUse server | 0.61 | 0.71 | 0.86x | 180.5 | 248.2 | match |
| VueUse unit | 29.57 | 20.46 | 1.45x | 257.5 | 985.4 | match |

Every sample exited 0 and every suite's pass/fail/skip/todo counts matched Vitest.

**Zod mismatch from 2026-12-20 did not recur.** All six custom samples passed 2898/0/0/0, matching Vitest. The earlier 2897/1/0/0 failure in `error.test.ts` > `safeParse builds the error on first read` > `result keeps fast properties` did not reproduce in this run. I did not isolate which change, if any, resolved it, so the cause remains unexplained. The Zod speedup is now a valid comparison.

Compared with 2026-12-20, the custom runner's relative wall time moved up on Zod (no longer "not comparable") and React Query (now 0.99x instead of 1.07x). Vite is still slower on the custom runner (0.66x). Peak RSS stays two to four times Vitest's on the larger suites.

### Node-only benchmark (`pnpm benchmark`)

Baseline: Vitest 4.1.5, installed flat in `/tmp/vitest-baseline` (with `jsdom` 27 and `happy-dom` 20) and passed via `BASELINE_VITEST`. Run with the script's default of 7 samples per runner, 2 workers; medians with ranges in brackets.

| Workload | Custom (ms) | Baseline (ms) | Baseline / custom |
| --- | ---: | ---: | ---: |
| startup-ts (1 file) | 244.2 [225.6–268.4] | 368.3 [351.3–398.0] | 1.51x |
| node-100 (100 files) | 2074.4 [2019.2–2092.1] | 5771.3 [5678.9–6149.3] | 2.78x |
| react-jsdom | 3735.6 [3680.9–3837.1] | 6502.2 [6331.6–6687.5] | 1.74x |
| react-happy-dom | 1592.3 [1560.7–1643.3] | 3974.9 [3908.3–4008.6] | 2.50x |

The previous run could not measure the DOM workloads: the baseline Vitest in pnpm's store cannot resolve `jsdom` from the generated project (`ERR_MODULE_NOT_FOUND`), so the script aborted. The flat install resolves this. The startup-ts and node-100 rows use the same workloads and Vitest version as the 2026-12-20 table (startup-ts moved from 1.68x to 1.51x; node-100 stayed at 2.78x), but this run used 7 samples instead of 3.

A fresh three-sample JS DOM scaling run of 32 tiny files measured median wall time and peak RSS:

| Workers | Isolated wall (s) | Isolated RSS (MiB) | Reused-worker wall (s) | Reused-worker RSS (MiB) |
| ---: | ---: | ---: | ---: | ---: |
| 4 | 3.69 | 584 | 0.80 | 617 |
| 8 | 3.02 | 1011 | 1.09 | 983 |

The isolated runs paid substantially more startup and memory cost. Reusing workers is faster in this synthetic workload but changes the isolation contract and is not enabled by default.

A fresh microbenchmark of 52,800 global property definitions across 51 measured samples found the optimized implementation at 23.781 ms median, versus 27.875 ms for the original implementation (14.7% less time).

## Worker scaling investigation (2026-12-20)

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

### Isolated worker startup profile (2026-12-20)

At `7f43efe` on Node v26.15.0, the largest runner-controlled phase for jsdom was loading the cached DOM library, not installing globals or creating the thread. React Query also spent more time loading its setup file than getting the worker ready.

Median elapsed milliseconds per worker, four workers, 24 isolated files per workload:

| Phase | Tiny Node | Tiny jsdom | React Query |
| --- | ---: | ---: | ---: |
| Spawn to Node preload probe | 15 | 13 | 14 |
| Preload probe to worker entry (includes static imports) | 73 | 77 | 79 |
| DOM library load | - | 188 | 200 |
| Window construction | - | 42 | 42 |
| Remaining environment setup | - | 18 | 17 |
| **Spawn to ready for file** | **88** | **347** | **357** |
| Setup files | <1 | <1 | 408 |
| Test module collection | 7 | 7 | 50 |
| Test execution through file cleanup | 2 | 3 | 183 |

One instrumented run per column, using monotonic timestamps in a temporary compiled copy, a fresh compile cache per invocation and existing DOM bundles. The tiny TypeScript files checked arithmetic and, in jsdom, element creation. React Query used the TanStack compatibility config. Excluded the one prewarmed tiny jsdom worker because its library load overlaps parent startup; React Query's config references the upstream environment rather than naming it, so none was prewarmed. The ready row measures spawn through receipt of the run command, before snapshot configuration. Medians are independent, workers overlap, and the preload, module hooks and logging add overhead. These are not additive wall-time savings.

**Two different jsdom versions load in each React Query worker.** In a follow-up run, `@testing-library/react-render-stream` took a median 270 ms of 425 ms of setup. A separate module-cache probe confirmed that all 24 workers already had the runner's jsdom 27.4.0 bundle loaded before that import, and all 24 gained the dependency's native jsdom 25.0.1 entry during it. The import timing includes other dependencies too. Do not alias these versions together or attribute the entire setup cost to the runner.

To test whether ESM interop was the main cost, a temporary build loaded only the cached CommonJS DOM bundle with `createRequire` instead of dynamic import. Uninstrumented four-worker wall times in seconds, three fresh-cache runs per build in A/B, B/A, A/B order:

| Workload | Current import (A) | Direct require (B) |
| --- | --- | --- |
| 24 tiny jsdom files | 2.57, 2.53, 2.57 | 2.41, 2.51, 2.47 |
| React Query | 7.92, 8.18, 8.05 | 10.91, 7.88, 10.88 |

All runs passed exactly 24 or 449 tests with no failures, skips or todos. The small synthetic improvement did not carry over reliably to React Query, so direct loading alone was not adopted at this stage.

### Moving DOM bundle resolution out of workers (2026-12-20)

The parent now caches successful bundle paths per environment for the run and retries misses while the background build completes. Ordinary DOM workers skip importing the runner's bundle helper and repeating package resolution, stat and cache-key computation. The initial speculative worker can still look up the bundle before the parent knows the config. Workers load the CommonJS file directly without ESM named-export scanning. Only the path is shared, not the evaluated library, globals or window.

Four workers, default isolation, Node v26.15.0, three runs per build with fresh compile caches and warm DOM bundles. Baseline `7f43efe` and final build ran sequentially in A/B, B/A, A/B order. Values are medians; CPU is user plus system and RSS is process peak.

| Workload | Wall s, before / after | CPU s, before / after | RSS MiB, before / after |
| --- | ---: | ---: | ---: |
| 32 tiny Node files | 1.09 / 1.05 | 4.42 / 4.34 | 211 / 211 |
| 32 tiny jsdom files | 3.58 / 3.36 | 17.61 / 16.16 | 562 / 513 |
| 32 tiny happy-dom files | 1.78 / 1.69 | 7.76 / 7.40 | 311 / 298 |
| Zustand | 2.84 / 2.45 | 11.16 / 11.01 | 756 / 716 |
| React Query | 8.23 / 8.13 | 41.99 / 41.65 | 1299 / 1263 |

Each tiny file checked array equality and, for DOM runs, element creation. All samples passed exactly 32, 289 or 449 tests respectively, with no skips or todos. Wall times were noisy: one updated jsdom run took 6.24 s and one baseline Zustand run took 5.43 s. The jsdom CPU and RSS reductions are more persuasive than small wall-time differences. Node is a control, not a claimed speedup.

Shared Jest imports were bundled at build time for comparison. Acorn remained eagerly loaded. In 20 alternating full Zod runs (e330964, Node 26.15.0, four workers, fresh compile cache per run), the unbundled build passed all 2,898 tests in 10/10 runs. The bundled build failed only `safeParse builds the error on first read > result keeps fast properties` in 10/10 runs. Median wall time fell from 14.665 s to 12.41 s and median user + system CPU time from 56.89 s to 49.10 s. All 34 CLI checks passed with bundling.

The subsequent Chai-based implementation removed the Jest bundle and uses local equality and spy implementations plus `@vitest/pretty-format`. All 36 CLI checks passed. Zod still failed the same fast-properties assertion in a full four-worker run (2,897 passed, 1 failed). The timings above compare the two earlier Jest builds, not the Chai implementation.

## Bulk inline snapshot updates

The updater used to visit the whole AST for each pending edit, repeatedly split source prefixes to find line and column offsets, and splice a new copy of the source for each replacement. It now indexes source lines once, visits the AST once, and assembles the updated file from the original source spans. It still picks the nearest call of the matching kind on the reported line. Conflicting or overlapping edits fail before writing the source file.

In five alternating fresh-process samples updating 1,200 inline snapshots in one TypeScript file, the median update and output verification went from 18.06 s to 24.1 ms. The median largest observed JavaScript heap use went from 41.94 MiB to 8.81 MiB (79% lower), taking the largest pre-GC heap sample or ending `heapUsed` within each run. This is a bulk-update stress case, not a speedup for normal `run` workloads. No heap probe was added to the upstream benchmark.

An end-to-end `run --update --maxWorkers=2` comparison used one TypeScript test with 400 calls to `expect(i).toMatchInlineSnapshot()`, one per line. The source and Node compile cache were reset for each run. Each runner passed the test and wrote all 400 expected values in all five samples. Run order rotated between the two builds and Vitest 5.1.2.

| Runner | Median wall time (s) | Median peak per-process RSS (MiB) |
| --- | ---: | ---: |
| Custom, before | 1.25 | 225.2 |
| Custom, after | 0.48 | 185.1 |
| Vitest | 0.51 | 128.1 |

The custom runner was faster in this bulk-update comparison, but still had higher per-process RSS than Vitest.

## Upstream hotspots

The unchanged runner's three-sample baseline was effectively tied with Vitest on React Query (12.08 s vs. 12.13 s), behind on Vite (3.37 s vs. 1.98 s) and behind on VueUse server (0.83 s vs. 0.70 s). All counts matched. Peak per-process RSS remained higher on each workload; it is not a JavaScript heap measurement and does not sum Vitest subprocesses.

On the Vite workload, the parent profile was dominated by Vite's own SSR transform work, including AST conversion, tokenization, and native transforms. Worker self-time and allocation samples identified `runInlinedModule`; the profile also showed the runner transforming Vite's already-built Node bundle. An experiment that omitted inline maps from executable strings sped up a synthetic evaluator workload, but failed Zod's V8 fast-properties assertion and did not establish an upstream wall-time improvement. It was not kept. With only the snapshot change, both runners passed all 2,898 Zod tests (one sample: 26.20 s custom, 33.70 s Vitest). Avoiding unnecessary transforms of already-built dependencies is the next target; the React Query profile below points separately to repeated DOM and native dependency startup.

## Follow-up: module loading and Oxc

- The evaluator passes Vite's fixed SSR arguments directly. When no mock is queued, active, or being registered, imports use Vite's promise directly instead of allocating a loader closure and adopting its promise.
- Mock-hoist rewriting uses the Oxc parser and visitor from Rolldown, which Vite also uses. It runs in the parent and shares results across workers for the duration of a run. The cache keeps only the last source and result per module ID, checks the exact transformed source before reuse, and never caches an evaluated namespace. The ordinary-module regex rejection still runs on cache misses.
- In an in-process graph of 1,000 inlined modules making 100,000 unmocked import calls against a shared dependency, median evaluation time fell from 143.84 ms to 127.80 ms (11.2%). Five alternating samples per build were taken after two warmups per process. This isolates the evaluator and import changes; it does not measure Oxc, worker startup, or end-to-end speed.
- In five alternating before/after runs of the Zod workload with two workers and a fresh Node compile-cache directory for every run, both builds passed all 2,898 tests each time. Median wall time was essentially unchanged (23.16 s to 23.23 s); median total CPU time fell from 48.43 s to 46.40 s (4.2%). These results do not establish an end-to-end wall-time speedup.
- Inline snapshot updates also use Oxc. The legacy external snapshot reader still uses Acorn: removing it caused Zod's V8 fast-properties assertion to fail, even though the affected test file did not have a legacy snapshot file.

The original profiles and Vitest comparison below predate these changes. See [BENCHMARKS.md](./BENCHMARKS.md) for the full upstream matrix.

## Follow-up: native loading and repeated runner work

A fresh Vite workload profile again pointed to SSR transforms in the parent (AST conversion and tokenization) and `runInlinedModule` in the workers (compilation and sampled heap allocations). The workload reached the same prebuilt Vite entry both through a bare `vite` import and through an explicit `file:` URL. Externalizing the package alone still left the file-URL path going through SSR. The compatibility config now externalizes both paths. This is opt-in: unlisted file URLs still use Vite as before.

The runner also stops creating timeout promises for empty async-assertion queues and awaiting empty per-test hook lists. It resolves report paths once per file and flushes the Node compile cache once per worker, not once per file.

| Workload | Custom before (wall / peak RSS) | Custom after (wall / peak RSS) | Vitest alongside after (wall / peak RSS) |
| --- | ---: | ---: | ---: |
| Vite | 3.13 s / 712.2 MiB | 2.33 s / 631.3 MiB | 1.58 s / 262.0 MiB |
| VueUse server | 0.72 s / 247.9 MiB | 0.78 s / 253.0 MiB | 0.66 s / 180.5 MiB |

Medians of three before and five after samples, with two workers and a fresh Node compile-cache directory for each invocation. Both runners passed all 161 Vite tests and both VueUse server tests in every run. Vite improved by 26% in wall time and 11% in peak RSS but is still behind Vitest. The changes did not establish an improvement on the startup-heavy VueUse server workload. RSS is not JavaScript heap usage.

For a separate heap check, the same custom build ran the Vite workload three times per config with `node --trace-gc-nvp`, alternating the upstream config and the native-loading config. All 161 tests passed each time. Based on V8's `start_object_size` at each GC, the median largest observed heap in any one isolate fell from 107.7 MiB to 68.3 MiB (37%); in the parent isolate it fell from 107.7 MiB to 61.2 MiB. These are pre-GC heap observations, not a simultaneous sum across isolates or a Vitest heap comparison.

The full matrix in [BENCHMARKS.md](./BENCHMARKS.md) is now measured with four workers (three samples per runner, matching counts everywhere). With two workers the custom runner led on Zod (1.46x), VueUse unit (1.09x), Vue reactivity (1.05x) and React Query (1.03x). With four workers, after the parallel-startup change, it leads on React Query (1.29x), VueUse unit (1.05x), Vue reactivity (1.04x), Zustand (1.04x) and Zod (1.04x), and is slower on Vite (0.71x) and VueUse server (0.85x). Peak RSS is 1.1x–4.3x Vitest's on every workload and grows with the worker count (React Query 747 → 1,084 MiB, VueUse unit 688 → 987 MiB). The two-worker figures above and the follow-up Vite/VueUse server comparison were measured with two workers.

A separate, uninstrumented Zod check passed all 2,898 tests on each runner: 23.61 s custom versus 30.95 s Vitest in one sample. It verifies parity, not a before/after speedup.

```sh
pnpm benchmark:upstream --suite vite --suite vueuse-server --samples 5 --workers 2 --output /tmp/runner-follow-up.md
```

## Method

The end-to-end numbers come from:

```sh
pnpm benchmark:upstream --samples 3 --workers 4 --output BENCHMARKS.md
```

The benchmark records wall time, CPU time, and peak RSS. It does not preload a JavaScript heap sampler: that preload changed Zod's V8 fast-properties assertion under the custom runner. The uninstrumented benchmark now passes all 2,898 Zod tests on both runners. Heap figures are omitted rather than collected with an intrusive probe.

CPU attribution came from V8 CPU profiles generated for two representative workloads:

- React Query: 449 tests in jsdom, with worker isolation and DOM setup.
- Zod: 2,898 tests in Node, with many transformed source and test modules.

Profiles aggregate all main-process and worker-isolate samples. Percentages below are sampled CPU time, not direct wall-time accounting. A test awaiting timers, I/O, or another worker appears as idle rather than as attributable CPU. Inclusive call-tree time is not used as overhead because frames that execute a test include the test's own cost.

## CPU distribution

| Profiled workload | Total samples | Idle | Active samples |
| --- | ---: | ---: | ---: |
| React Query / jsdom | 46,657 | 15,894 (34.1%) | 30,763 |
| Zod / Node | 99,370 | 31,351 (31.5%) | 68,019 |

The active CPU categories are:

| Category | React Query | Zod |
| --- | ---: | ---: |
| Node/V8 runtime, module loading, and native I/O | 47.3% | 22.7% |
| Workload dependencies | 30.0% | 7.8% |
| Runner dependencies (`expect`, Vite, and supporting libraries) | 5.6% | 13.5% |
| Custom-runner source, self time only | 2.5% | 10.3% |
| Workload source and tests | 2.1% | 6.7% |
| Garbage collection | 5.0% | 4.0% |
| Native/program frames | 2.1% | 3.9% |

Self-time hotspots inside custom-runner code:

| Function | React Query samples | Zod samples |
| --- | ---: | ---: |
| `runInlinedModule` | 337 (0.7% of total) | 5,212 (5.2% of total) |
| Test-body call and timeout wrapper | 77 (0.2%) | 215 (0.2%) |
| Assertion proxy creation/wrapping | 28 (0.1%) | 199 (0.2%) |
| Worker result/command handling | 25 (0.1%) | 197 (0.2%) |
| Hoist-source rewriting | 8 (<0.1%) | 83 (0.1%) |
| Module request transport | 9 (<0.1%) | 76 (0.1%) |
| Mock substitution | not sampled | 32 (<0.1%) |

Important external hotspots:

- React Query spends most active CPU in Node/CommonJS loading and jsdom-related dependencies. Large examples include CommonJS wrapping, module compilation, file reads, package resolution, and jsdom/cssstyle initialization.
- Zod's largest external samples are `synckit` message handling (5.2% of total), then `expect` (0.9%). These are workload/runner dependencies rather than custom-runner code.
- Vite's small selected workload is fast enough that process startup, worker setup, and inter-process/module transport can dominate the observed 2.71-second custom-runner wall time.

## Where the time goes

### Startup and module loading

This is the main cost for jsdom workloads and a major cost for Node workloads. Each isolated file worker initializes the runner, Vite module machinery, the environment, and upstream dependencies. Node's own CommonJS and ESM loaders then read, resolve, compile, and cache modules.

Evidence:

- 47.3% of React Query active CPU is in Node/V8 runtime.
- 30.0% is in React Query dependencies, especially jsdom/cssstyle.
- 2.5% is in custom-runner source.

Optimizing runner loops will not materially change this workload unless module/environment startup can be avoided or reduced.

### Transformed-module evaluation

This is the clearest runner-owned hotspot in Zod. `runInlinedModule` rewrites hoist syntax and executes generated Vite code with `AsyncFunction`.

Evidence:

- 5.2% of all Zod profile samples are self time in `runInlinedModule`.
- Only 0.1% is self time in `rewriteHoists`, after the fast path.
- The rest includes evaluating generated code and its surrounding module machinery.

### Test lifecycle

`runTest`, `runSuite`, timeout wrappers, Jest state reset, hooks, cleanup, and result construction have low measured self time in both workloads. The test body is naturally visible in the inclusive call stack, but that is test cost rather than runner overhead.

### Assertions

Custom assertion wrapping appears at 0.1%-0.2% of total samples. The underlying `expect` implementation costs roughly 0.9% of the Zod profile. A direct matcher fast path would therefore have a small ceiling and must preserve Chai fallback, aliases, soft assertions, async assertions, and poll behavior.

### Worker transport and coordination

Worker message handlers, Vite module requests, and result reporting are below 0.2% of total samples individually. Transport CPU is secondary; the possible impact is reducing startup or waits, not micro-optimizing message handling.

## Optimization priorities

### 1. Investigate reusable isolated workers

**Potential impact:** high for short jsdom files and Vite unit suites.

**Why:** 25 React Query isolates repeatedly initialize jsdom and upstream dependencies. Reusing a worker process could amortize Node startup and Vite construction.

**Constraint:** isolation semantics must remain exact. Module caches, globals, DOM state, mocks, hooks, snapshots, and timers all need deterministic teardown.

**Experiment:** benchmark a worker that persists only for files with identical environment/configuration, rebuilding the test module namespace and DOM on each file. Compare counts, memory, and at least five alternating samples before adopting it.

### 2. Cache transformed evaluation artifacts where safe

**Potential impact:** medium for large Node suites, especially repeated upstream modules.

**Why:** `runInlinedModule` is 5.2% of the Zod profile.

**Experiment:** cache only the hoist-rewritten string and generated `AsyncFunction` constructor argument shape per unchanged Vite code string within a module loader. Do not reuse evaluated state or bypass Vite invalidation. Measure peak heap as well as wall time.

### 3. Externalize stable Node dependencies more aggressively

**Potential impact:** medium for workloads dominated by Node module resolution and repeated compilation.

**Why:** Node/V8 loading is 47.3% of React Query active CPU and 22.7% of Zod active CPU.

**Constraint:** transformations, aliases, conditions, mocks, and source maps must continue to use Vite where required.

**Experiment:** profile which inlined modules spend the most time in `AsyncFunction` evaluation and can safely load through Node without changing mock/interoperability behavior.

### 4. Add a direct Jest assertion path behind compatibility checks

**Potential impact:** low to medium; small profile ceiling.

**Why:** assertion wrapping costs less than 0.2% of total samples, while the underlying `expect` library costs about 0.9%.

**Experiment:** only bypass the Chai proxy when the requested key is a known Jest matcher and neither soft assertions nor a custom message is active. Keep all fallback behavior and add matcher/negation/async tests.

### 5. Keep current hoist candidate scan

**Implemented:** one combined regular expression now rejects ordinary modules before detailed hoist and dynamic-import checks.

**Measured effect:** a 333-file Zod source microbenchmark improved hoist-detection time by approximately 28% (258.5 ms to 202.4 ms over the same repeated corpus). End-to-end A/B timing was noisy and did not establish a wall-time gain.

This is worth keeping because it is a low-risk fast rejection path, but it should not be represented as a proven end-to-end speedup.

## Findings from the original upstream benchmark

- Custom-runner wall time was lower for Zustand, Zod, and VueUse server in this single run.
- React Query, Vue reactivity, Vite, and VueUse unit were slower under the custom runner.
- Zod is now comparable: both runners pass all 2,898 tests; the custom runner measured 1.20x faster in this single sample.
- These are single samples and should not be used as stable performance estimates.

## Next experiments

1. Add opt-in phase timings around Vite server creation, worker startup, setup files, collection, test execution, snapshot persistence, and teardown.
2. Capture separate timing for first worker creation and reusable requests when `test.isolate` is false.
3. Build an isolated-worker reuse prototype and compare both jsdom and Node suites.
4. Add a transformed-module cache prototype and investigate heap measurement that does not perturb test execution.
5. Re-run at least five alternating Vitest/custom samples before updating performance conclusions.

## Follow-up: parallel worker startup

On a one-file React + jsdom project (`pnpm bench:micro:cli`), a run spent about 170 ms in the parent (importing Vite, loading config, creating the server) before the first worker was even created, then about 225 ms loading jsdom inside that worker.

- The parent now asks Vite to transform the first test files while workers boot.
- `cli.ts` is a thin entry that spawns one worker before Vite is imported. The worker preloads the DOM library chosen from `--environment` or, failing that, a regex match on the config text, and receives its real options in a later `init` message. A wrong guess only wastes work on that thread. Unused prewarmed workers are terminated.
- Thirty interleaved fresh-process runs on the React + jsdom project (Node v26.15.0): median 668 ms before, 620 ms with the transform warmup, 500 ms with the early worker. All 27 CLI tests pass.
