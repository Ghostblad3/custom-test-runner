# Upstream test-runner benchmarks

Measured 2026-12-21T09:35:16.327Z with Node v26.15.0 on linux/x64 (12th Gen Intel(R) Core(TM) i5-12500H, 16 available logical CPUs).
3 sample(s) per runner, max 4 workers; runners and workloads never overlap.
Baseline uses each checkout’s installed Vitest. Starts alternate between runners across samples; each invocation gets a fresh Node compile-cache directory. OS caches are not cleared.

Wall time includes startup, collection, tests, and reporting. CPU is user + system time (see individual samples below).
RSS is GNU time’s peak resident set size for the largest process, not the sum of simultaneous child processes. Worker threads share their process RSS.
No JavaScript heap sampler or NODE_OPTIONS preload is used because preloading changes a V8-sensitive upstream test under the custom runner. Vitest writes JSON and the custom runner writes its usual text results to files.
Parity compares passed/failed/skipped/todo counts, with Vitest on the left and custom on the right. `vs` indicates missing counts or counts that vary between samples. Speedup is reported only when all runs pass with identical counts.
See the [bulk inline snapshot benchmarks](./perfvormance.md#bulk-inline-snapshot-updates) for update speed and JavaScript heap measurements.

| Suite | Revision | Parity (Vitest vs custom) | Vitest wall (s) | Custom wall (s) | Vitest RSS (MiB) | Custom RSS (MiB) | Vitest / custom wall |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| react-query | `40991b1` | 449/0/0/0 = 449/0/0/0 | 6.81 | 6.89 | 253.3 | 1151.9 | 0.99x |
| vue-reactivity | `c4718f1` | 487/0/4/0 = 487/0/4/0 | 1.63 | 1.43 | 491.4 | 484.7 | 1.14x |
| zustand | `e76346b` | 289/0/0/0 = 289/0/0/0 | 2.76 | 2.23 | 175.2 | 703.4 | 1.24x |
| zod | `e330964` | 2898/0/0/0 = 2898/0/0/0 | 16.11 | 10.72 | 395.8 | 1109.1 | 1.50x |
| vite | `e89f649` | 161/0/0/0 = 161/0/0/0 | 1.62 | 2.47 | 265.7 | 601.1 | 0.66x |
| vueuse-server | `51bd204` | 2/0/0/0 = 2/0/0/0 | 0.61 | 0.71 | 180.5 | 248.2 | 0.86x |
| vueuse-unit | `51bd204` | 964/0/1/1 = 964/0/1/1 | 29.57 | 20.46 | 257.5 | 985.4 | 1.45x |

Table values are medians. A ratio above 1x means the custom runner was faster for that workload.

## Findings

- Lower custom runner wall time: vue-reactivity, zustand, zod, vueuse-unit.
- Higher custom runner wall time: react-query, vite, vueuse-server.

## Individual samples

### react-query (Vitest 5.0.5)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 6.91 | 29.74 | 6.04 | 250.4 | 449/0/0/0 | 0 |
| custom | 6.89 | 31.25 | 4.28 | 1659.7 | 449/0/0/0 | 0 |
| custom | 9.62 | 30.67 | 3.29 | 1136.7 | 449/0/0/0 | 0 |
| vitest | 6.81 | 32.40 | 5.76 | 253.3 | 449/0/0/0 | 0 |
| vitest | 6.67 | 31.89 | 5.50 | 253.4 | 449/0/0/0 | 0 |
| custom | 6.64 | 30.53 | 3.15 | 1151.9 | 449/0/0/0 | 0 |

### vue-reactivity (Vitest 4.1.12)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 1.83 | 5.31 | 0.78 | 491.4 | 487/0/4/0 | 0 |
| custom | 1.43 | 3.19 | 0.72 | 484.7 | 487/0/4/0 | 0 |
| custom | 1.38 | 3.09 | 0.57 | 493.9 | 487/0/4/0 | 0 |
| vitest | 1.63 | 5.01 | 0.78 | 488.6 | 487/0/4/0 | 0 |
| vitest | 1.59 | 4.89 | 0.81 | 506.0 | 487/0/4/0 | 0 |
| custom | 1.46 | 3.30 | 0.58 | 479.8 | 487/0/4/0 | 0 |

### zustand (Vitest 5.1.0)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 6.06 | 10.94 | 2.91 | 177.6 | 289/0/0/0 | 0 |
| custom | 2.59 | 11.18 | 2.14 | 1424.6 | 289/0/0/0 | 0 |
| custom | 2.23 | 9.43 | 1.16 | 703.4 | 289/0/0/0 | 0 |
| vitest | 2.76 | 11.74 | 2.97 | 171.4 | 289/0/0/0 | 0 |
| vitest | 2.69 | 11.37 | 2.94 | 175.2 | 289/0/0/0 | 0 |
| custom | 1.89 | 8.13 | 0.74 | 681.9 | 289/0/0/0 | 0 |

### zod (Vitest 4.1.5)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 15.47 | 58.55 | 10.44 | 433.5 | 2898/0/0/0 | 0 |
| custom | 14.31 | 32.91 | 4.74 | 1065.1 | 2898/0/0/0 | 0 |
| custom | 10.72 | 31.01 | 4.72 | 1109.1 | 2898/0/0/0 | 0 |
| vitest | 17.90 | 57.43 | 10.46 | 394.3 | 2898/0/0/0 | 0 |
| vitest | 16.11 | 61.75 | 11.10 | 395.8 | 2898/0/0/0 | 0 |
| custom | 10.70 | 31.11 | 4.50 | 1112.7 | 2898/0/0/0 | 0 |

### vite (Vitest 5.1.2)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 1.79 | 3.55 | 1.19 | 268.7 | 161/0/0/0 | 0 |
| custom | 5.07 | 3.84 | 1.07 | 590.0 | 161/0/0/0 | 0 |
| custom | 2.18 | 4.02 | 0.96 | 601.1 | 161/0/0/0 | 0 |
| vitest | 1.62 | 3.46 | 0.89 | 265.7 | 161/0/0/0 | 0 |
| vitest | 1.58 | 3.57 | 0.85 | 261.5 | 161/0/0/0 | 0 |
| custom | 2.47 | 4.18 | 1.38 | 623.9 | 161/0/0/0 | 0 |

### vueuse-server (Vitest 5.1.0)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 0.85 | 0.77 | 0.20 | 177.4 | 2/0/0/0 | 0 |
| custom | 0.71 | 0.78 | 0.22 | 248.7 | 2/0/0/0 | 0 |
| custom | 0.72 | 0.87 | 0.17 | 239.3 | 2/0/0/0 | 0 |
| vitest | 0.61 | 0.71 | 0.27 | 182.3 | 2/0/0/0 | 0 |
| vitest | 0.57 | 0.67 | 0.24 | 180.5 | 2/0/0/0 | 0 |
| custom | 0.64 | 0.74 | 0.16 | 248.2 | 2/0/0/0 | 0 |

### vueuse-unit (Vitest 5.1.0)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 30.77 | 122.09 | 24.89 | 257.4 | 964/0/1/1 | 0 |
| custom | 20.46 | 86.21 | 10.09 | 1635.3 | 964/0/1/1 | 0 |
| custom | 21.63 | 79.50 | 8.15 | 966.9 | 964/0/1/1 | 0 |
| vitest | 28.46 | 114.82 | 22.47 | 266.1 | 964/0/1/1 | 0 |
| vitest | 29.57 | 120.46 | 23.82 | 257.5 | 964/0/1/1 | 0 |
| custom | 19.57 | 84.10 | 8.78 | 985.4 | 964/0/1/1 | 0 |
