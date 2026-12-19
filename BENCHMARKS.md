# Upstream test-runner benchmarks

Measured 2026-12-19T15:39:49.455Z with Node v26.15.0 on linux/x64 (12th Gen Intel(R) Core(TM) i5-12500H, 16 available logical CPUs).
1 sample(s) per runner, max 2 workers; runners and workloads never overlap.
Baseline uses each checkout’s installed Vitest. Starts alternate between runners across samples; each invocation gets a fresh Node compile-cache directory. OS caches are not cleared.

Wall time includes startup, collection, tests, and reporting. CPU is user + system time (see individual samples below).
RSS is GNU time’s peak resident set size for the largest process, not the sum of simultaneous child processes. Worker threads share their process RSS.
Heap is the largest sampled **used V8 heap** of any single Node isolate (main process, worker thread, or child), not allocated capacity or total heap. The same 20 ms probe runs on both and can miss brief peaks.
Vitest writes JSON and the custom runner writes its usual text results to files. Counts are passed/failed/skipped/todo. Speedup is reported only when all runs pass with identical counts.
An uninstrumented compatibility run completed all 2,898 Zod tests. The Zod sample below used the benchmark's 20 ms heap probe and failed only the `result keeps fast properties` assertion, so its performance remains non-comparable.

| Suite | Revision | Vitest | Custom | Vitest wall (s) | Custom wall (s) | Vitest RSS / heap (MiB) | Custom RSS / heap (MiB) | Vitest / custom wall |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| react-query | `40991b1` | 449/0/0/0 | 449/0/0/0 | 14.26 | 11.63 | 253.0 / 117.1 | 734.6 / 118.6 | 1.23x |
| vue-reactivity | `c4718f1` | 487/0/4/0 | 487/0/4/0 | 5.16 | 2.01 | 413.5 / 77.5 | 474.9 / 66.5 | 2.57x |
| zustand | `e76346b` | 289/0/0/0 | 289/0/0/0 | 3.92 | 3.46 | 172.9 / 72.5 | 520.9 / 65.7 | 1.13x |
| zod | `e330964` | 2898/0/0/0 | 2897/1/0/0 | 27.58 | 18.86 | 412.6 / 203.9 | 970.8 / 84.8 | not comparable |
| vite | `e89f649` | 161/0/0/0 | 161/0/0/0 | 1.74 | 2.71 | 256.0 / 81.5 | 671.7 / 82.7 | 0.64x |
| vueuse-server | `51bd204` | 2/0/0/0 | 2/0/0/0 | 0.77 | 0.76 | 182.7 / 36.8 | 260.8 / 42.3 | 1.01x |
| vueuse-unit | `51bd204` | 964/0/1/1 | 964/0/1/1 | 45.15 | 38.84 | 262.2 / 99.8 | 658.1 / 84.7 | 1.16x |

Table values are medians. A ratio above 1x means the custom runner was faster for that workload.

## Findings

- Lower custom runner wall time: react-query, vue-reactivity, zustand, vueuse-server, vueuse-unit.
- Higher custom runner wall time: vite.
- Not comparable because counts or exit statuses differ, or no tests passed: zod.
- These are single-run observations, not stable performance estimates.

## Individual samples

### react-query (Vitest 5.0.5)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Used heap (MiB) | Isolates sampled | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 14.26 | 34.93 | 7.19 | 253.0 | 117.1 | 25 | 449/0/0/0 | 0 |
| custom | 11.63 | 30.53 | 2.91 | 734.6 | 118.6 | 25 | 449/0/0/0 | 0 |

### vue-reactivity (Vitest 4.1.12)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Used heap (MiB) | Isolates sampled | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 5.16 | 4.26 | 0.68 | 413.5 | 77.5 | 18 | 487/0/4/0 | 0 |
| custom | 2.01 | 3.75 | 0.55 | 474.9 | 66.5 | 18 | 487/0/4/0 | 0 |

### zustand (Vitest 5.1.0)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Used heap (MiB) | Isolates sampled | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 3.92 | 8.18 | 1.79 | 172.9 | 72.5 | 15 | 289/0/0/0 | 0 |
| custom | 3.46 | 7.96 | 1.06 | 520.9 | 65.7 | 15 | 289/0/0/0 | 0 |

### zod (Vitest 4.1.5)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Used heap (MiB) | Isolates sampled | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 27.58 | 48.12 | 8.42 | 412.6 | 203.9 | 199 | 2898/0/0/0 | 0 |
| custom | 18.86 | 37.66 | 5.03 | 970.8 | 84.8 | 199 | 2897/1/0/0 | 1 |

- custom: packages/zod/src/v4/classic/tests/error.test.ts > safeParse builds the error on first read > result keeps fast properties

### vite (Vitest 5.1.2)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Used heap (MiB) | Isolates sampled | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 1.74 | 2.74 | 0.71 | 256.0 | 81.5 | 3 | 161/0/0/0 | 0 |
| custom | 2.71 | 4.08 | 1.00 | 671.7 | 82.7 | 3 | 161/0/0/0 | 0 |

### vueuse-server (Vitest 5.1.0)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Used heap (MiB) | Isolates sampled | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 0.77 | 0.83 | 0.21 | 182.7 | 36.8 | 3 | 2/0/0/0 | 0 |
| custom | 0.76 | 0.92 | 0.18 | 260.8 | 42.3 | 3 | 2/0/0/0 | 0 |

### vueuse-unit (Vitest 5.1.0)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Used heap (MiB) | Isolates sampled | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 45.15 | 85.35 | 17.08 | 262.2 | 99.8 | 134 | 964/0/1/1 | 0 |
| custom | 38.84 | 82.84 | 8.38 | 658.1 | 84.7 | 134 | 964/0/1/1 | 0 |
