# Test runner performance proposals

Start with unnecessary Vite transforms and uneven file scheduling. Both can
reduce wall time without changing the default isolation contract. The largest
longer-term opportunity is reducing work repeated for every isolated file.

The [worker startup profile](./perfvormance.md#isolated-worker-startup-profile-2026-12-20)
recorded a median 347 ms to prepare a tiny jsdom worker, compared with 3 ms for
execution and cleanup. React Query spent another 408 ms per worker on setup
files. These phase timings overlap across workers; they are not projected
wall-time savings. Impact ratings below are estimates, not measured gains.

## High impact

### 1. Reuse workers while isolating each test file

Prototype a persistent [worker](./src/worker.ts) with a fresh execution context
and module registry per file. In a [32-file jsdom benchmark](./perfvormance.md),
four isolated workers took 3.69 s versus 0.80 s with isolation disabled. That
gap motivates the experiment, but does not predict the speed of isolated reuse.

Keep the prototype opt-in. Verify that globals, native and transformed modules,
DOM state, mocks, timers, hooks and snapshots cannot leak between files. React
Query previously failed intermittently with `isolate: false`, so disabling
isolation is not a substitute.

### 2. Reduce DOM and setup dependency initialization

The [DOM bundle](./src/dom-bundle.ts) already exists, but loading it still took
188-200 ms per worker in the startup profile. Measure compilation separately
from evaluation. Test reusable compilation artifacts for stable dependencies
and defer optional [environment](./src/environment.ts) features where possible.
Keep a fresh window and run setup side effects for every isolated file. Do not
alias the two different jsdom versions observed in React Query.

### 3. Skip unnecessary Vite transformations

Profile the remaining expensive SSR transforms. Extend the existing
[native loading path](./src/cli/worker.ts) to explicitly eligible prebuilt
dependencies, checking both package imports and file URLs. Keep Vite in charge
when plugins, aliases, mocks, export conditions or source maps require it.

An [earlier Vite experiment](./perfvormance.md#follow-up-native-loading-and-repeated-runner-work)
reduced wall time from 3.13 s to 2.33 s. That improvement is already in the
baseline; measure additional candidates independently.

### 4. Reduce worker-to-parent module requests

One [instrumented VueUse run](./FUNCTION-CALLS.md) recorded about 48,500
module transport calls. Measure round-trip latency, payload sizes and duplicate
requests before changing the [protocol](./src/protocol.ts). First try combining
identical in-flight requests, accounting for importer and fetch options. If
message latency dominates, test batching known static dependencies. Share
immutable source data only, not evaluated module state.

## Medium impact

### 5. Cache eligible transformation results across runs

Extend beyond the existing [in-memory hoist cache](./src/modules/hoists.ts)
and Node compile cache. Persist transformed source only when source content,
configuration, plugin inputs, dependency changes, resolution conditions and
tool versions can be tracked reliably. Bypass the cache otherwise. Measure
warm reruns separately from cold CI starts and test invalidation after edits.

### 6. Schedule slow files first

Use historical file durations to order the [execution queue](./src/cli/execution.ts)
so long files are less likely to leave other workers idle at the end. Keep
discovery order for reporting and as a fallback for unknown durations. Start
with isolated runs and compare worker idle time on suites with uneven file costs.

### 7. Choose concurrency based on workload and memory

Compare the [current CPU-based default](./src/cli/main.ts) with limits informed
by environment, available memory and file count. In one React Query experiment,
moving from four to eight workers cut wall time from 10.86 s to 7.44 s but
raised peak RSS from 1,208 to 1,925 MiB. Respect explicit `maxWorkers` settings
and keep the pool bounded; earlier spare-worker experiments increased contention.

### 8. Reduce worker bootstrap imports

The [worker entry point](./src/worker.ts) took 73-79 ms to reach after the
preload probe, including static imports. Profile that import graph and try
deferring rarely used features such as inline snapshot updates or expensive
failure formatting. Measure both startup and first use so work moved into
collection is not mistaken for a speedup.

## Small impact

### 9. Batch terminal output

The [reporter](./src/cli/execution.ts) writes one line per result. Buffer
successful results in bounded chunks, flush before errors and respect stream
backpressure. Compare large suites with redirected output and verify unchanged
text, ordering and exit status.

### 10. Avoid redundant test file reads

The [scheduler](./src/cli/execution.ts) reads every file to detect environment
directives before Vite loads it. Measure duplicate reads and try reusing source
where the loader permits it, or overlap directive detection with active tests.
Preserve all currently accepted directive positions and invalid-environment errors.

## Suggested experiment order

1. **Lower-cost changes:** native loading, scheduling, bootstrap imports,
   output batching and file reads (3, 6, 8, 9, 10).
2. **Shared infrastructure:** module transport, concurrency and persistent
   caching (4, 7, 5).
3. **Isolation-sensitive changes:** DOM initialization and reusable execution
   contexts (2, 1).

## Acceptance criteria

- Compare one change at a time using at least five alternating before/after
  samples. Report median and range for wall time, CPU time and peak RSS.
- Test cold and warm caches separately at one, four and eight workers. Use
  both the [scaling benchmark](./benchmarks/scaling.mjs) and representative
  [upstream suites](./BENCHMARKS.md). Peak process RSS is not total memory
  across child processes.
- Require passing exit statuses and identical passed, failed, skipped and todo
  counts. Resolve the recorded Zod parity failure before claiming a Zod speedup.
- For changes to isolation or scheduling, vary file order and check for leaked
  state, missing or duplicate files, and workers left running after shutdown.  
  
  
Vite falls back because **Rolldown uses native Rust bindings that aren't compatible with our VM isolation yet.**

We encountered three problems:

1. **Native addons:** Our VM loader rejects `.node` binaries.
2. **Module loading:** Some CommonJS dependencies synchronously require ES modules.
3. **Cross-realm identity:** Even after enabling native loading, Rolldown rejected VM-created objects and regular expressions. This caused 88 test failures.

For example:

```text
Value is none of these types `String`, `RegExp`
on BindingViteResolvePluginConfig.builtins
```

The fallback in `execution.ts` detects explicitly externalized file URLs or native addons and selects fresh workers.

**Can we eliminate the fallback?** Potentially. The next approach I'd investigate is a native-module bridge that converts VM values into host-realm equivalents at the binding boundary.

However, the current fallback is broader than necessary. We could first narrow it so ordinary externalized JavaScript files don't unnecessarily disable VM isolation.
