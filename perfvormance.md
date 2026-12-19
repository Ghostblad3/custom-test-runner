# Performance investigation

Measured 2026-12-19 with Node v26.15.0 on Linux/x64. Upstream runs use two test workers and the existing compatibility configurations.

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
