# Upstream test-runner benchmarks

Measured 2026-12-19T13:45:38.811Z with Node v26.15.0 on linux/x64 (12th Gen Intel(R) Core(TM) i5-12500H, 16 available logical CPUs).
1 sample(s) per runner, max 2 workers; runners and workloads never overlap.
Baseline uses each checkout’s installed Vitest. Starts alternate between runners across samples; each invocation gets a fresh Node compile-cache directory. OS caches are not cleared.

Wall time includes startup, collection, tests, and reporting. CPU is user + system time (see individual samples below).
RSS is GNU time’s peak resident set size for the largest process, not the sum of simultaneous child processes. Worker threads share their process RSS.
Heap is the largest sampled **used V8 heap** of any single Node isolate (main process, worker thread, or child), not allocated capacity or total heap. The same 20 ms probe runs on both and can miss brief peaks.
Vitest writes JSON and the custom runner writes its usual text results to files. Counts are passed/failed/skipped/todo. Speedup is reported only when all runs pass with identical counts.

| Suite | Revision | Vitest | Custom | Vitest wall (s) | Custom wall (s) | Vitest RSS / heap (MiB) | Custom RSS / heap (MiB) | Vitest / custom wall |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| react-query | `40991b1` | 449/0/0/0 | 449/0/0/0 | 11.09 | 13.00 | 253.3 / 115.5 | 745.6 / 118.5 | 0.85x |
| vue-reactivity | `c4718f1` | 487/0/4/0 | 487/0/4/0 | 2.13 | 2.02 | 407.1 / 73.4 | 463.6 / 66.4 | 1.05x |
| zustand | `e76346b` | 289/0/0/0 | 289/0/0/0 | 3.59 | 3.52 | 185.6 / 73.3 | 491.5 / 65.9 | 1.02x |
| zod | `e330964` | 2898/0/0/0 | 2897/1/0/0 | 26.95 | 19.86 | 411.5 / 204.9 | 966.0 / 100.0 | not comparable |
| vite | `e89f649` | 161/0/0/0 | 161/0/0/0 | 1.67 | 5.80 | 263.2 / 86.6 | 712.6 / 103.8 | 0.29x |
| vueuse-server | `51bd204` | 2/0/0/0 | 2/0/0/0 | 0.64 | 0.69 | 172.2 / 36.9 | 253.6 / 42.1 | 0.93x |
| vueuse-unit | `51bd204` | 964/0/1/1 | 964/0/1/1 | 43.23 | 41.13 | 254.0 / 99.3 | 656.1 / 80.2 | 1.05x |

Table values are medians. A ratio above 1x means the custom runner was faster for that workload.

## Findings

- Lower custom runner wall time: vue-reactivity, zustand, vueuse-unit.
- Higher custom runner wall time: react-query, vite, vueuse-server.
- Not comparable because counts or exit statuses differ, or no tests passed: zod.
- These are single-run observations, not stable performance estimates.

## Individual samples

### react-query (Vitest 5.0.5)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Used heap (MiB) | Isolates sampled | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 11.09 | 27.22 | 4.97 | 253.3 | 115.5 | 25 | 449/0/0/0 | 0 |
| custom | 13.00 | 26.38 | 2.26 | 745.6 | 118.5 | 25 | 449/0/0/0 | 0 |

### vue-reactivity (Vitest 4.1.12)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Used heap (MiB) | Isolates sampled | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 2.13 | 4.37 | 0.65 | 407.1 | 73.4 | 18 | 487/0/4/0 | 0 |
| custom | 2.02 | 3.47 | 0.77 | 463.6 | 66.4 | 18 | 487/0/4/0 | 0 |

### zustand (Vitest 5.1.0)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Used heap (MiB) | Isolates sampled | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 3.59 | 8.47 | 1.49 | 185.6 | 73.3 | 15 | 289/0/0/0 | 0 |
| custom | 3.52 | 8.29 | 1.03 | 491.5 | 65.9 | 15 | 289/0/0/0 | 0 |

### zod (Vitest 4.1.5)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Used heap (MiB) | Isolates sampled | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 26.95 | 47.17 | 9.21 | 411.5 | 204.9 | 199 | 2898/0/0/0 | 0 |
| custom | 19.86 | 39.51 | 4.81 | 966.0 | 100.0 | 199 | 2897/1/0/0 | 1 |

- custom: packages/zod/src/v4/classic/tests/error.test.ts > safeParse builds the error on first read > result keeps fast properties

### vite (Vitest 5.1.2)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Used heap (MiB) | Isolates sampled | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 1.67 | 2.80 | 0.97 | 263.2 | 86.6 | 3 | 161/0/0/0 | 0 |
| custom | 5.80 | 4.33 | 1.14 | 712.6 | 103.8 | 3 | 161/0/0/0 | 0 |

### vueuse-server (Vitest 5.1.0)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Used heap (MiB) | Isolates sampled | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 0.64 | 0.90 | 0.13 | 172.2 | 36.9 | 3 | 2/0/0/0 | 0 |
| custom | 0.69 | 0.90 | 0.10 | 253.6 | 42.1 | 3 | 2/0/0/0 | 0 |

### vueuse-unit (Vitest 5.1.0)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Used heap (MiB) | Isolates sampled | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 43.23 | 90.04 | 17.09 | 254.0 | 99.3 | 134 | 964/0/1/1 | 0 |
| custom | 41.13 | 89.55 | 8.38 | 656.1 | 80.2 | 134 | 964/0/1/1 | 0 |
