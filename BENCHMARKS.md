# Upstream test-runner benchmarks

Measured 2026-12-19T14:35:48.078Z with Node v26.15.0 on linux/x64 (12th Gen Intel(R) Core(TM) i5-12500H, 16 available logical CPUs).
1 sample(s) per runner, max 2 workers; runners and workloads never overlap.
Baseline uses each checkout’s installed Vitest. Starts alternate between runners across samples; each invocation gets a fresh Node compile-cache directory. OS caches are not cleared.

Wall time includes startup, collection, tests, and reporting. CPU is user + system time (see individual samples below).
RSS is GNU time’s peak resident set size for the largest process, not the sum of simultaneous child processes. Worker threads share their process RSS.
Heap is the largest sampled **used V8 heap** of any single Node isolate (main process, worker thread, or child), not allocated capacity or total heap. The same 20 ms probe runs on both and can miss brief peaks.
Vitest writes JSON and the custom runner writes its usual text results to files. Counts are passed/failed/skipped/todo. Speedup is reported only when all runs pass with identical counts.
An uninstrumented compatibility run also completed all 2,898 Zod tests. The Zod sample below used the benchmark's 20 ms heap probe and failed only the `result keeps fast properties` test, so its performance remains non-comparable.

| Suite | Revision | Vitest | Custom | Vitest wall (s) | Custom wall (s) | Vitest RSS / heap (MiB) | Custom RSS / heap (MiB) | Vitest / custom wall |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| react-query | `40991b1` | 449/0/0/0 | 449/0/0/0 | 11.82 | 11.42 | 254.0 / 117.9 | 740.1 / 118.7 | 1.04x |
| vue-reactivity | `c4718f1` | 487/0/4/0 | 487/0/4/0 | 2.30 | 5.32 | 411.8 / 76.8 | 482.5 / 66.4 | 0.43x |
| zustand | `e76346b` | 289/0/0/0 | 289/0/0/0 | 4.36 | 4.25 | 179.0 / 73.2 | 493.0 / 65.9 | 1.03x |
| zod | `e330964` | 2898/0/0/0 | 2897/1/0/0 | 33.10 | 22.89 | 466.3 / 196.2 | 792.1 / 211.8 | not comparable |
| vite | `e89f649` | 161/0/0/0 | 161/0/0/0 | 4.90 | 3.29 | 257.6 / 85.9 | 710.4 / 103.4 | 1.49x |
| vueuse-server | `51bd204` | 2/0/0/0 | 2/0/0/0 | 0.76 | 0.83 | 183.5 / 36.8 | 250.9 / 42.3 | 0.92x |
| vueuse-unit | `51bd204` | 964/0/1/1 | 964/0/1/1 | 50.11 | 50.08 | 255.9 / 99.1 | 666.0 / 84.5 | 1.00x |

Table values are medians. A ratio above 1x means the custom runner was faster for that workload.

## Findings

- Lower custom runner wall time: react-query, zustand, vite, vueuse-unit.
- Higher custom runner wall time: vue-reactivity, vueuse-server.
- Not comparable because counts or exit statuses differ, or no tests passed: zod.
- These are single-run observations, not stable performance estimates.

## Individual samples

### react-query (Vitest 5.0.5)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Used heap (MiB) | Isolates sampled | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 11.82 | 28.39 | 5.17 | 254.0 | 117.9 | 25 | 449/0/0/0 | 0 |
| custom | 11.42 | 29.42 | 2.88 | 740.1 | 118.7 | 25 | 449/0/0/0 | 0 |

### vue-reactivity (Vitest 4.1.12)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Used heap (MiB) | Isolates sampled | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 2.30 | 4.60 | 0.83 | 411.8 | 76.8 | 18 | 487/0/4/0 | 0 |
| custom | 5.32 | 4.34 | 0.74 | 482.5 | 66.4 | 18 | 487/0/4/0 | 0 |

### zustand (Vitest 5.1.0)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Used heap (MiB) | Isolates sampled | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 4.36 | 10.07 | 2.16 | 179.0 | 73.2 | 15 | 289/0/0/0 | 0 |
| custom | 4.25 | 10.31 | 1.20 | 493.0 | 65.9 | 15 | 289/0/0/0 | 0 |

### zod (Vitest 4.1.5)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Used heap (MiB) | Isolates sampled | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 33.10 | 59.13 | 11.41 | 466.3 | 196.2 | 199 | 2898/0/0/0 | 0 |
| custom | 22.89 | 46.50 | 5.82 | 792.1 | 211.8 | 199 | 2897/1/0/0 | 1 |

- custom: packages/zod/src/v4/classic/tests/error.test.ts > safeParse builds the error on first read > result keeps fast properties

### vite (Vitest 5.1.2)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Used heap (MiB) | Isolates sampled | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 4.90 | 3.31 | 0.97 | 257.6 | 85.9 | 3 | 161/0/0/0 | 0 |
| custom | 3.29 | 5.01 | 1.26 | 710.4 | 103.4 | 3 | 161/0/0/0 | 0 |

### vueuse-server (Vitest 5.1.0)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Used heap (MiB) | Isolates sampled | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 0.76 | 0.96 | 0.20 | 183.5 | 36.8 | 3 | 2/0/0/0 | 0 |
| custom | 0.83 | 1.01 | 0.23 | 250.9 | 42.3 | 3 | 2/0/0/0 | 0 |

### vueuse-unit (Vitest 5.1.0)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Used heap (MiB) | Isolates sampled | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 50.11 | 105.99 | 20.14 | 255.9 | 99.1 | 134 | 964/0/1/1 | 0 |
| custom | 50.08 | 103.22 | 11.23 | 666.0 | 84.5 | 134 | 964/0/1/1 | 0 |
