# Upstream test-runner benchmarks

Measured 2026-12-19T15:59:08.951Z with Node v26.15.0 on linux/x64 (12th Gen Intel(R) Core(TM) i5-12500H, 16 available logical CPUs).
1 sample(s) per runner, max 2 workers; runners and workloads never overlap.
Baseline uses each checkout’s installed Vitest. Starts alternate between runners across samples; each invocation gets a fresh Node compile-cache directory. OS caches are not cleared.

Wall time includes startup, collection, tests, and reporting. CPU is user + system time (see individual samples below).
RSS is GNU time’s peak resident set size for the largest process, not the sum of simultaneous child processes. Worker threads share their process RSS.
No JavaScript heap sampler or NODE_OPTIONS preload is used because preloading changes a V8-sensitive upstream test under the custom runner. Vitest writes JSON and the custom runner writes its usual text results to files.
Counts are passed/failed/skipped/todo. Speedup is reported only when all runs pass with identical counts.

| Suite | Revision | Vitest | Custom | Vitest wall (s) | Custom wall (s) | Vitest RSS (MiB) | Custom RSS (MiB) | Vitest / custom wall |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| react-query | `40991b1` | 449/0/0/0 | 449/0/0/0 | 11.94 | 14.89 | 250.2 | 746.0 | 0.80x |
| vue-reactivity | `c4718f1` | 487/0/4/0 | 487/0/4/0 | 2.55 | 2.64 | 407.5 | 465.5 | 0.97x |
| zustand | `e76346b` | 289/0/0/0 | 289/0/0/0 | 4.34 | 3.87 | 182.1 | 503.0 | 1.12x |
| zod | `e330964` | 2898/0/0/0 | 2898/0/0/0 | 30.36 | 25.33 | 393.5 | 916.0 | 1.20x |
| vite | `e89f649` | 161/0/0/0 | 161/0/0/0 | 1.94 | 3.24 | 260.6 | 701.8 | 0.60x |
| vueuse-server | `51bd204` | 2/0/0/0 | 2/0/0/0 | 0.83 | 0.81 | 184.1 | 258.9 | 1.02x |
| vueuse-unit | `51bd204` | 964/0/1/1 | 964/0/1/1 | 47.25 | 47.82 | 242.8 | 678.9 | 0.99x |

Table values are medians. A ratio above 1x means the custom runner was faster for that workload.

## Findings

- Lower custom runner wall time: zustand, zod, vueuse-server.
- Higher custom runner wall time: react-query, vue-reactivity, vite, vueuse-unit.
- These are single-run observations, not stable performance estimates.

## Individual samples

### react-query (Vitest 5.0.5)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 11.94 | 29.63 | 5.21 | 250.2 | 449/0/0/0 | 0 |
| custom | 14.89 | 30.58 | 3.29 | 746.0 | 449/0/0/0 | 0 |

### vue-reactivity (Vitest 4.1.12)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 2.55 | 5.17 | 0.77 | 407.5 | 487/0/4/0 | 0 |
| custom | 2.64 | 4.83 | 0.86 | 465.5 | 487/0/4/0 | 0 |

### zustand (Vitest 5.1.0)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 4.34 | 9.73 | 1.84 | 182.1 | 289/0/0/0 | 0 |
| custom | 3.87 | 9.11 | 1.08 | 503.0 | 289/0/0/0 | 0 |

### zod (Vitest 4.1.5)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 30.36 | 53.79 | 9.56 | 393.5 | 2898/0/0/0 | 0 |
| custom | 25.33 | 45.17 | 5.62 | 916.0 | 2898/0/0/0 | 0 |

### vite (Vitest 5.1.2)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 1.94 | 2.79 | 1.06 | 260.6 | 161/0/0/0 | 0 |
| custom | 3.24 | 4.70 | 1.39 | 701.8 | 161/0/0/0 | 0 |

### vueuse-server (Vitest 5.1.0)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 0.83 | 0.95 | 0.24 | 184.1 | 2/0/0/0 | 0 |
| custom | 0.81 | 1.04 | 0.16 | 258.9 | 2/0/0/0 | 0 |

### vueuse-unit (Vitest 5.1.0)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 47.25 | 97.98 | 20.61 | 242.8 | 964/0/1/1 | 0 |
| custom | 47.82 | 99.02 | 9.53 | 678.9 | 964/0/1/1 | 0 |
