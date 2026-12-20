# Upstream test-runner benchmarks

Measured 2026-12-20T13:59:30.011Z with Node v26.15.0 on linux/x64 (12th Gen Intel(R) Core(TM) i5-12500H, 16 available logical CPUs).
3 sample(s) per runner, max 4 workers; runners and workloads never overlap.
Baseline uses each checkout’s installed Vitest. Starts alternate between runners across samples; each invocation gets a fresh Node compile-cache directory. OS caches are not cleared.

Wall time includes startup, collection, tests, and reporting. CPU is user + system time (see individual samples below).
RSS is GNU time’s peak resident set size for the largest process, not the sum of simultaneous child processes. Worker threads share their process RSS.
No JavaScript heap sampler or NODE_OPTIONS preload is used because preloading changes a V8-sensitive upstream test under the custom runner. Vitest writes JSON and the custom runner writes its usual text results to files.
Parity compares passed/failed/skipped/todo counts, with Vitest on the left and custom on the right. `vs` indicates missing counts or counts that vary between samples. Speedup is reported only when all runs pass with identical counts.
See the [bulk inline snapshot benchmarks](./perfvormance.md#bulk-inline-snapshot-updates) for update speed and JavaScript heap measurements.

| Suite | Revision | Parity (Vitest vs custom) | Vitest wall (s) | Custom wall (s) | Vitest RSS (MiB) | Custom RSS (MiB) | Vitest / custom wall |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| react-query | `40991b1` | 449/0/0/0 = 449/0/0/0 | 7.75 | 7.76 | 253.1 | 1190.1 | 1.00x |
| vue-reactivity | `c4718f1` | 487/0/4/0 = 487/0/4/0 | 1.75 | 1.92 | 502.0 | 514.9 | 0.91x |
| zustand | `e76346b` | 289/0/0/0 = 289/0/0/0 | 3.10 | 2.63 | 175.8 | 767.3 | 1.18x |
| zod | `e330964` | 2898/0/0/0 = 2898/0/0/0 | 20.27 | 13.78 | 470.3 | 1143.4 | 1.47x |
| vite | `e89f649` | 161/0/0/0 = 161/0/0/0 | 1.74 | 2.29 | 261.3 | 607.5 | 0.76x |
| vueuse-server | `51bd204` | 2/0/0/0 = 2/0/0/0 | 0.61 | 0.76 | 184.6 | 257.5 | 0.80x |
| vueuse-unit | `51bd204` | 964/0/1/1 = 964/0/1/1 | 27.22 | 24.38 | 263.6 | 1062.5 | 1.12x |

Table values are medians. A ratio above 1x means the custom runner was faster for that workload.

## Findings

- Lower custom runner wall time: zustand, zod, vueuse-unit.
- Higher custom runner wall time: react-query, vue-reactivity, vite, vueuse-server.

## Individual samples

### react-query (Vitest 5.0.5)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 7.75 | 35.38 | 7.25 | 253.1 | 449/0/0/0 | 0 |
| custom | 7.50 | 35.11 | 3.49 | 1190.1 | 449/0/0/0 | 0 |
| custom | 10.72 | 35.67 | 3.84 | 1217.4 | 449/0/0/0 | 0 |
| vitest | 7.93 | 36.68 | 6.48 | 253.3 | 449/0/0/0 | 0 |
| vitest | 7.67 | 36.45 | 6.13 | 252.9 | 449/0/0/0 | 0 |
| custom | 7.76 | 33.54 | 3.95 | 1145.9 | 449/0/0/0 | 0 |

### vue-reactivity (Vitest 4.1.12)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 1.75 | 5.17 | 0.93 | 477.8 | 487/0/4/0 | 0 |
| custom | 1.97 | 5.62 | 0.97 | 514.9 | 487/0/4/0 | 0 |
| custom | 1.92 | 5.27 | 0.84 | 514.8 | 487/0/4/0 | 0 |
| vitest | 4.67 | 5.22 | 0.84 | 505.6 | 487/0/4/0 | 0 |
| vitest | 1.71 | 5.35 | 0.87 | 502.0 | 487/0/4/0 | 0 |
| custom | 1.81 | 5.00 | 0.75 | 515.0 | 487/0/4/0 | 0 |

### zustand (Vitest 5.1.0)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 3.10 | 12.49 | 3.35 | 171.1 | 289/0/0/0 | 0 |
| custom | 2.66 | 10.37 | 1.16 | 808.1 | 289/0/0/0 | 0 |
| custom | 2.32 | 9.23 | 1.03 | 767.3 | 289/0/0/0 | 0 |
| vitest | 2.85 | 12.21 | 2.32 | 175.8 | 289/0/0/0 | 0 |
| vitest | 3.12 | 12.87 | 4.43 | 176.4 | 289/0/0/0 | 0 |
| custom | 2.63 | 10.72 | 1.02 | 758.3 | 289/0/0/0 | 0 |

### zod (Vitest 4.1.5)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 20.27 | 65.73 | 12.02 | 488.7 | 2898/0/0/0 | 0 |
| custom | 13.78 | 51.13 | 7.02 | 1157.3 | 2898/0/0/0 | 0 |
| custom | 16.87 | 52.42 | 6.88 | 1143.4 | 2898/0/0/0 | 0 |
| vitest | 15.86 | 60.07 | 11.51 | 396.5 | 2898/0/0/0 | 0 |
| vitest | 20.35 | 66.74 | 11.76 | 470.3 | 2898/0/0/0 | 0 |
| custom | 13.76 | 52.71 | 6.58 | 1032.5 | 2898/0/0/0 | 0 |

### vite (Vitest 5.1.2)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 1.76 | 3.54 | 1.22 | 261.3 | 161/0/0/0 | 0 |
| custom | 2.24 | 4.08 | 1.14 | 599.4 | 161/0/0/0 | 0 |
| custom | 2.31 | 4.14 | 1.18 | 635.4 | 161/0/0/0 | 0 |
| vitest | 1.66 | 3.80 | 0.76 | 259.9 | 161/0/0/0 | 0 |
| vitest | 1.74 | 3.77 | 1.02 | 262.8 | 161/0/0/0 | 0 |
| custom | 2.29 | 4.05 | 1.33 | 607.5 | 161/0/0/0 | 0 |

### vueuse-server (Vitest 5.1.0)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 0.70 | 0.93 | 0.17 | 178.2 | 2/0/0/0 | 0 |
| custom | 0.74 | 0.87 | 0.23 | 250.7 | 2/0/0/0 | 0 |
| custom | 0.76 | 0.90 | 0.23 | 257.5 | 2/0/0/0 | 0 |
| vitest | 0.61 | 0.88 | 0.12 | 184.6 | 2/0/0/0 | 0 |
| vitest | 0.61 | 0.76 | 0.22 | 186.9 | 2/0/0/0 | 0 |
| custom | 3.64 | 0.88 | 0.16 | 257.7 | 2/0/0/0 | 0 |

### vueuse-unit (Vitest 5.1.0)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 27.22 | 121.31 | 25.66 | 264.5 | 964/0/1/1 | 0 |
| custom | 24.31 | 90.91 | 8.96 | 1064.8 | 964/0/1/1 | 0 |
| custom | 24.38 | 91.64 | 9.27 | 1055.6 | 964/0/1/1 | 0 |
| vitest | 29.45 | 118.22 | 24.88 | 260.2 | 964/0/1/1 | 0 |
| vitest | 26.20 | 117.93 | 24.20 | 263.6 | 964/0/1/1 | 0 |
| custom | 24.43 | 91.50 | 8.70 | 1062.5 | 964/0/1/1 | 0 |
