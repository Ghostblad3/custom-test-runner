# Upstream test-runner benchmarks

Measured 2026-12-19T17:44:19.995Z with Node v26.15.0 on linux/x64 (12th Gen Intel(R) Core(TM) i5-12500H, 16 available logical CPUs).
3 sample(s) per runner, max 4 workers; runners and workloads never overlap.
Baseline uses each checkout’s installed Vitest. Starts alternate between runners across samples; each invocation gets a fresh Node compile-cache directory. OS caches are not cleared.

Wall time includes startup, collection, tests, and reporting. CPU is user + system time (see individual samples below).
RSS is GNU time’s peak resident set size for the largest process, not the sum of simultaneous child processes. Worker threads share their process RSS.
No JavaScript heap sampler or NODE_OPTIONS preload is used because preloading changes a V8-sensitive upstream test under the custom runner. Vitest writes JSON and the custom runner writes its usual text results to files.
Parity compares passed/failed/skipped/todo counts, with Vitest on the left and custom on the right. `vs` indicates missing counts or counts that vary between samples. Speedup is reported only when all runs pass with identical counts.
See the [bulk inline snapshot benchmarks](./perfvormance.md#bulk-inline-snapshot-updates) for update speed and JavaScript heap measurements.

| Suite | Revision | Parity (Vitest vs custom) | Vitest wall (s) | Custom wall (s) | Vitest RSS (MiB) | Custom RSS (MiB) | Vitest / custom wall |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| react-query | `40991b1` | 449/0/0/0 = 449/0/0/0 | 9.66 | 7.47 | 251.8 | 1089.9 | 1.29x |
| vue-reactivity | `c4718f1` | 487/0/4/0 = 487/0/4/0 | 1.73 | 1.66 | 493.8 | 522.0 | 1.04x |
| zustand | `e76346b` | 289/0/0/0 = 289/0/0/0 | 2.65 | 2.55 | 175.1 | 656.4 | 1.04x |
| zod | `e330964` | 2898/0/0/0 = 2898/0/0/0 | 16.50 | 15.89 | 416.8 | 1149.9 | 1.04x |
| vite | `e89f649` | 161/0/0/0 = 161/0/0/0 | 1.57 | 2.21 | 264.0 | 615.2 | 0.71x |
| vueuse-server | `51bd204` | 2/0/0/0 = 2/0/0/0 | 0.61 | 0.72 | 184.5 | 249.5 | 0.85x |
| vueuse-unit | `51bd204` | 964/0/1/1 = 964/0/1/1 | 28.08 | 26.71 | 263.4 | 983.7 | 1.05x |

Table values are medians. A ratio above 1x means the custom runner was faster for that workload.

## Findings

- Lower custom runner wall time: react-query, vue-reactivity, zustand, zod, vueuse-unit.
- Higher custom runner wall time: vite, vueuse-server.

## Individual samples

### react-query (Vitest 5.0.5)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 9.66 | 44.10 | 9.20 | 251.8 | 449/0/0/0 | 0 |
| custom | 7.19 | 31.90 | 4.18 | 1077.6 | 449/0/0/0 | 0 |
| custom | 8.17 | 36.82 | 4.35 | 1095.4 | 449/0/0/0 | 0 |
| vitest | 9.88 | 33.43 | 5.80 | 251.3 | 449/0/0/0 | 0 |
| vitest | 7.16 | 33.92 | 5.97 | 251.8 | 449/0/0/0 | 0 |
| custom | 7.47 | 34.52 | 3.79 | 1089.9 | 449/0/0/0 | 0 |

### vue-reactivity (Vitest 4.1.12)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 1.78 | 5.45 | 0.89 | 493.8 | 487/0/4/0 | 0 |
| custom | 1.66 | 4.67 | 0.78 | 531.7 | 487/0/4/0 | 0 |
| custom | 1.64 | 4.68 | 0.71 | 522.0 | 487/0/4/0 | 0 |
| vitest | 1.59 | 4.86 | 0.80 | 500.3 | 487/0/4/0 | 0 |
| vitest | 1.73 | 5.48 | 0.73 | 491.5 | 487/0/4/0 | 0 |
| custom | 1.78 | 5.03 | 0.82 | 517.5 | 487/0/4/0 | 0 |

### zustand (Vitest 5.1.0)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 3.18 | 12.83 | 3.77 | 176.6 | 289/0/0/0 | 0 |
| custom | 5.43 | 10.34 | 1.50 | 638.7 | 289/0/0/0 | 0 |
| custom | 2.55 | 10.57 | 1.49 | 656.4 | 289/0/0/0 | 0 |
| vitest | 2.59 | 10.93 | 2.77 | 175.1 | 289/0/0/0 | 0 |
| vitest | 2.65 | 10.90 | 3.03 | 171.9 | 289/0/0/0 | 0 |
| custom | 2.48 | 10.30 | 1.30 | 665.6 | 289/0/0/0 | 0 |

### zod (Vitest 4.1.5)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 16.50 | 63.86 | 10.74 | 415.8 | 2898/0/0/0 | 0 |
| custom | 15.89 | 48.85 | 6.60 | 1033.9 | 2898/0/0/0 | 0 |
| custom | 12.91 | 48.71 | 6.26 | 1149.9 | 2898/0/0/0 | 0 |
| vitest | 18.62 | 59.87 | 11.31 | 469.1 | 2898/0/0/0 | 0 |
| vitest | 15.69 | 59.66 | 11.52 | 416.8 | 2898/0/0/0 | 0 |
| custom | 16.38 | 50.64 | 6.32 | 1164.4 | 2898/0/0/0 | 0 |

### vite (Vitest 5.1.2)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 1.70 | 3.27 | 1.22 | 264.0 | 161/0/0/0 | 0 |
| custom | 2.15 | 3.97 | 1.03 | 615.2 | 161/0/0/0 | 0 |
| custom | 2.21 | 4.00 | 1.16 | 614.2 | 161/0/0/0 | 0 |
| vitest | 1.57 | 3.28 | 1.00 | 269.1 | 161/0/0/0 | 0 |
| vitest | 1.57 | 3.60 | 0.80 | 257.6 | 161/0/0/0 | 0 |
| custom | 2.25 | 4.12 | 1.15 | 660.8 | 161/0/0/0 | 0 |

### vueuse-server (Vitest 5.1.0)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 0.68 | 0.86 | 0.21 | 176.1 | 2/0/0/0 | 0 |
| custom | 0.74 | 0.87 | 0.22 | 247.6 | 2/0/0/0 | 0 |
| custom | 0.72 | 0.89 | 0.16 | 250.7 | 2/0/0/0 | 0 |
| vitest | 0.61 | 0.81 | 0.17 | 184.5 | 2/0/0/0 | 0 |
| vitest | 0.61 | 0.78 | 0.23 | 185.5 | 2/0/0/0 | 0 |
| custom | 0.72 | 0.89 | 0.14 | 249.5 | 2/0/0/0 | 0 |

### vueuse-unit (Vitest 5.1.0)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 28.19 | 112.31 | 23.12 | 263.4 | 964/0/1/1 | 0 |
| custom | 26.71 | 103.53 | 12.15 | 969.3 | 964/0/1/1 | 0 |
| custom | 23.56 | 103.76 | 10.77 | 983.7 | 964/0/1/1 | 0 |
| vitest | 27.66 | 111.58 | 22.24 | 261.3 | 964/0/1/1 | 0 |
| vitest | 28.08 | 113.14 | 22.16 | 264.9 | 964/0/1/1 | 0 |
| custom | 27.18 | 107.26 | 11.53 | 1001.6 | 964/0/1/1 | 0 |
