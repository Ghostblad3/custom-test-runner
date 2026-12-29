# Test runner performance proposals

Updated 2026-12-21. Start by profiling repeated module compilation and VM
memory retention. Keep fresh workers as the default: VM isolation already
reduces startup costs on large DOM suites, but uses more memory and shares
some worker-level state. See the [isolation options](./README.md) for details.

## Current baseline

The [upstream benchmarks](./BENCHMARKS.md) used three samples per runner,
four workers maximum and a fresh Node compile cache per invocation. Both
custom modes matched Vitest's passed/failed/skipped/todo counts on all seven
suites. The VM benchmark enabled `vmNative`; Vite now runs in per-file VMs
with that option, so native interop is no longer a prerequisite for this work.

| Suite          | Vitest (s) | Fresh workers (s) | VM (s) | Fresh workers RSS (MiB) | VM RSS (MiB) |
| -------------- | ---------: | ----------------: | -----: | ----------------------: | -----------: |
| VueUse unit    |      25.87 |             19.13 |  12.09 |                   993.5 |       2147.4 |
| React Query    |       6.88 |              6.55 |   4.66 |                  1143.1 |       1665.4 |
| Zustand        |       2.56 |              1.92 |   1.42 |                   700.1 |        866.6 |
| Zod            |      16.82 |             11.31 |  10.29 |                  1092.9 |       2412.7 |
| Vue reactivity |       1.64 |              1.36 |   1.40 |                   490.4 |        597.9 |
| Vite           |       1.61 |              2.17 |   2.29 |                   625.3 |        658.2 |
| VueUse server  |       0.59 |              0.69 |   0.73 |                   246.1 |        266.8 |

Values are medians. RSS measures the largest process, not the sum across
child processes. VM mode saved 7.04 seconds on VueUse unit versus fresh
workers, but more than doubled peak RSS. Both modes still trailed Vitest
on Vite and VueUse server.

## Proposals by estimated impact

These rankings are hypotheses, not measured gains. They prioritize wall time
unless otherwise noted. Implementation order also accounts for regression risk.

### 1. Reuse compiled module artifacts across VM contexts

**Very high potential | Medium risk | VM**

Implemented a [bounded per-worker cache](./src/vm-compiler.ts) of unbound
`vm.Script` objects for identical Vite transforms. Each context gets a fresh
async function, registry and evaluation. Direct reuse avoids serializing and
validating V8 data on this path. Changed source, wrapper parameters or V8 flags
trigger compilation. Native ESM retains its existing cache rejection fallback.

After building, run `node benchmarks/vm-compile.mjs`. Medians of three runs
on Node 26.15.0, 128 synthetic modules in 32 fresh contexts per process:

| Strategy           | First context compile (ms) | Warm compile per context (ms) | Evaluation per context (ms) | Peak RSS (MiB) |
| ------------------ | -------------------------: | ----------------------------: | --------------------------: | -------------: |
| AsyncFunction      |                       6.28 |                          0.38 |                        0.14 |           65.8 |
| Serialized V8 data |                       7.90 |                          0.54 |                        0.15 |           68.1 |
| Reused Script      |                       6.99 |                          0.22 |                        0.13 |           67.6 |

Compilation includes lookup, cache population and wrapper creation, but not
context creation or source transfer. V8 can also cache compilation internally.
In one four-worker Zod comparison, VM time went from 10.01 to 9.69 s and
peak RSS from 2451.1 to 2355.2 MiB. All seven VM workloads matched Vitest
counts. One sample is not enough to establish a suite-level speedup.

### 2. Reduce DOM and setup initialization

**Very high potential | Medium risk | Both modes**

A historical startup profile
measured 188-200 ms loading the DOM bundle per worker and another 408 ms
running React Query setup. These phases overlap across workers; they are not
projected wall-time savings. Profile the current [DOM bundle](./src/dom-bundle.ts)
and setup dependencies, then defer optional initialization where safe.
Preserve a fresh window and setup side effects per file. Do not alias distinct
jsdom versions.

### 3. Reduce VM memory consumption

**Very high memory impact | Medium risk | VM**

Track memory across successive files and check whether completed contexts,
module registries, DOM objects, timers or listeners remain reachable. Distinguish
retained references from delayed garbage collection and legitimate cache growth.
Fix confirmed retention first. If memory still grows, test bounded caches and
worker recycling between files, measuring the startup cost of recycling.

### 4. Skip unnecessary Vite transformations

**High potential | Medium risk | Both modes**

Profile remaining SSR transforms, starting with Vite. The [native loading
path](./src/cli/worker.ts) already handles selected prebuilt dependencies.
Measure additional candidates independently, checking package imports and file
URLs. Keep Vite in charge when plugins, aliases, mocks, export conditions or
source maps require it.

### 5. Reduce worker-parent module requests

**High potential | Low to medium risk | Both modes**

One [instrumented VueUse run](./FUNCTION-CALLS.md) recorded about 48,500
module transport calls. Measure round-trip latency, payload sizes and duplicate
requests before changing the [protocol](./src/protocol.ts). First combine
identical in-flight requests accounting for importer and fetch options. Test
batching static dependencies only if latency dominates. Share immutable source,
not evaluated state.

### 6. Cache eligible transformations across runs

**High potential on warm runs | Medium risk | Both modes**

Extend beyond the [in-memory hoist cache](./src/modules/hoists.ts) and Node
compile cache. Persist transformed source only when source content, configuration,
plugin inputs, dependencies, resolution conditions and tool versions can be
tracked reliably. Bypass the cache otherwise. Test invalidation after edits
and measure cold-start overhead separately.

### 7. Reduce worker bootstrap imports

**Medium to high potential | Low risk | Primarily fresh workers**

The [worker entry point](./src/worker.ts) took 73-79 ms to reach after the
preload probe, including static imports. Profile that graph and defer rarely
used features such as inline snapshot updates or failure formatting. Measure
first use as well as startup so moving work into collection does not count as
a speedup.

### 8. Schedule slow files first

**Medium potential | Low risk | Both isolated modes**

Use historical durations to order the [execution queue](./src/cli/execution.ts).
Preserve discovery order for reporting and as a fallback for unknown durations.
Measure worker idle time on uneven suites. Leave shared-state runs unchanged.

### 9. Choose concurrency based on workload and memory

**Medium potential | Low to medium risk | Both modes**

Compare the [CPU-based default](./src/cli/main.ts) with limits informed by
environment, isolation mode, memory and file count. In an earlier React Query
experiment, moving from four to eight workers cut wall time from 10.86 s to
7.44 s but raised peak RSS from 1,208 to 1,925 MiB. Respect explicit
`maxWorkers` and avoid spare workers that increase contention.

### 10. Optimize assertion hot paths

**Medium potential | Medium risk | Both modes**

Profile the [shared assertion core](./src/assertion/core.ts), deep equality
and asymmetric matchers on assertion-heavy suites. Target allocations and
failure formatting on successful assertions. Preserve equality semantics,
custom matchers and failure diagnostics.

### 11. Batch terminal output

**Low potential | Low risk | Both modes**

Buffer successful results in bounded chunks in the [reporter](./src/cli/execution.ts).
Flush before errors and respect backpressure. Verify unchanged text, ordering
and exit status with terminal and redirected output.

### 12. Avoid redundant test file reads

**Low potential | Low risk | Both modes**

Measure duplicate reads between [environment detection](./src/cli/execution.ts)
and Vite. Reuse source where the loader permits it or overlap detection with
active tests. Preserve accepted directive positions and invalid-environment errors.

## Suggested experiment order

1. **Profile first:** separate compilation, evaluation and transport costs
   and track VM memory across files (1, 3, 5).
2. **Lower-risk changes:** bootstrap imports, scheduling, request deduplication,
   output batching and redundant reads (7, 8, 5, 11, 12).
3. **Module loading and setup:** native loading, compilation reuse, DOM
   initialization and persistent transformations (4, 1, 2, 6).
4. **Memory and scaling:** address confirmed retention, test recycling if
   needed, then tune concurrency (3, 9). Revisit assertions if profiles show
   significant remaining cost (10).

## Acceptance criteria

- Compare one change at a time with at least five alternating before/after
  samples. Report median and range for wall time, CPU time and peak RSS.
- Measure fresh workers and VM separately, with cold and warm caches at one,
  four and eight workers. Use the [scaling benchmark](./benchmarks/scaling.mjs)
  and [upstream harness](./benchmarks/upstream.mts).
- Require passing CLI and compatibility tests, successful exits and identical
  passed/failed/skipped/todo counts against Vitest on all seven upstream suites.
  Also check the [standalone Zod VM case](./ABANDONED_OPTIMIZATIONS.MD#compatibility-sensitive-optimizations):
  full-suite parity did not rule out a failure when run alone.
- For isolation or scheduling changes, vary file order and check for leaked
  globals, modules, DOM state, mocks, timers, hooks and snapshots. Check for
  missing or duplicate files and workers left running after shutdown.
- Preserve default fresh-worker isolation. Keep changes that weaken isolation
  or materially increase memory opt-in and document the trade-off.
