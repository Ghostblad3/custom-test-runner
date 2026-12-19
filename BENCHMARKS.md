# Upstream test-runner benchmarks

Measured 2026-12-19T16:22:11.238Z with Node v26.15.0 on linux/x64 (12th Gen Intel(R) Core(TM) i5-12500H, 16 available logical CPUs).
1 sample(s) per runner, max 2 workers; runners and workloads never overlap.
Baseline uses each checkout’s installed Vitest. Starts alternate between runners across samples; each invocation gets a fresh Node compile-cache directory. OS caches are not cleared.

Wall time includes startup, collection, tests, and reporting. CPU is user + system time (see individual samples below).
RSS is GNU time’s peak resident set size for the largest process, not the sum of simultaneous child processes. Worker threads share their process RSS.
No JavaScript heap sampler or NODE_OPTIONS preload is used because preloading changes a V8-sensitive upstream test under the custom runner. Vitest writes JSON and the custom runner writes its usual text results to files.
Counts are passed/failed/skipped/todo. Speedup is reported only when all runs pass with identical counts.

| Suite | Revision | Vitest | Custom | Vitest wall (s) | Custom wall (s) | Vitest RSS (MiB) | Custom RSS (MiB) | Vitest / custom wall |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| react-query | `40991b1` | 449/0/0/0 | 449/0/0/0 | 9.74 | 12.62 | 251.8 | 746.8 | 0.77x |
| vue-reactivity | `c4718f1` | 487/0/4/0 | 487/0/4/0 | 2.14 | 2.01 | 428.6 | 463.5 | 1.06x |
| zustand | `e76346b` | 289/0/0/0 | 289/0/0/0 | 3.64 | 3.39 | 178.3 | 500.8 | 1.07x |
| zod | `e330964` | 2898/0/0/0 | 2898/0/0/0 | 27.45 | 19.30 | 490.6 | 1062.1 | 1.42x |
| vite | `e89f649` | 161/0/0/0 | 161/0/0/0 | 1.63 | 5.78 | 259.8 | 705.4 | 0.28x |
| vueuse-server | `51bd204` | 2/0/0/0 | 2/0/0/0 | 0.70 | 0.76 | 178.9 | 250.1 | 0.92x |
| vueuse-unit | `51bd204` | 964/0/1/1 | 964/0/1/1 | 43.34 | 40.58 | 265.8 | 685.1 | 1.07x |

Table values are medians. A ratio above 1x means the custom runner was faster for that workload.

## Findings

- Lower custom runner wall time: vue-reactivity, zustand, zod, vueuse-unit.
- Higher custom runner wall time: react-query, vite, vueuse-server.
- These are single-run observations, not stable performance estimates.

## Individual samples

### react-query (Vitest 5.0.5)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 9.74 | 23.51 | 4.51 | 251.8 | 449/0/0/0 | 0 |
| custom | 12.62 | 24.72 | 2.55 | 746.8 | 449/0/0/0 | 0 |

### vue-reactivity (Vitest 4.1.12)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 2.14 | 4.42 | 0.68 | 428.6 | 487/0/4/0 | 0 |
| custom | 2.01 | 3.96 | 0.40 | 463.5 | 487/0/4/0 | 0 |

### zustand (Vitest 5.1.0)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 3.64 | 8.35 | 1.66 | 178.3 | 289/0/0/0 | 0 |
| custom | 3.39 | 7.86 | 0.98 | 500.8 | 289/0/0/0 | 0 |

### zod (Vitest 4.1.5)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 27.45 | 47.24 | 9.10 | 490.6 | 2898/0/0/0 | 0 |
| custom | 19.30 | 38.78 | 5.16 | 1062.1 | 2898/0/0/0 | 0 |

### vite (Vitest 5.1.2)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 1.63 | 2.82 | 0.75 | 259.8 | 161/0/0/0 | 0 |
| custom | 5.78 | 4.15 | 1.17 | 705.4 | 161/0/0/0 | 0 |

### vueuse-server (Vitest 5.1.0)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 0.70 | 0.81 | 0.30 | 178.9 | 2/0/0/0 | 0 |
| custom | 0.76 | 0.90 | 0.18 | 250.1 | 2/0/0/0 | 0 |

### vueuse-unit (Vitest 5.1.0)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 43.34 | 87.18 | 18.94 | 265.8 | 964/0/1/1 | 0 |
| custom | 40.58 | 86.91 | 8.84 | 685.1 | 964/0/1/1 | 0 |
