# Upstream test-runner benchmarks

Measured 2026-12-19T17:09:25.285Z with Node v26.15.0 on linux/x64 (12th Gen Intel(R) Core(TM) i5-12500H, 16 available logical CPUs).
3 sample(s) per runner, max 4 workers; runners and workloads never overlap.
Baseline uses each checkout’s installed Vitest. Starts alternate between runners across samples; each invocation gets a fresh Node compile-cache directory. OS caches are not cleared.

Wall time includes startup, collection, tests, and reporting. CPU is user + system time (see individual samples below).
RSS is GNU time’s peak resident set size for the largest process, not the sum of simultaneous child processes. Worker threads share their process RSS.
No JavaScript heap sampler or NODE_OPTIONS preload is used because preloading changes a V8-sensitive upstream test under the custom runner. Vitest writes JSON and the custom runner writes its usual text results to files.
Parity compares passed/failed/skipped/todo counts, with Vitest on the left and custom on the right. `vs` indicates missing counts or counts that vary between samples. Speedup is reported only when all runs pass with identical counts.
See the [bulk inline snapshot benchmarks](./perfvormance.md#bulk-inline-snapshot-updates) for update speed and JavaScript heap measurements.

| Suite | Revision | Parity (Vitest vs custom) | Vitest wall (s) | Custom wall (s) | Vitest RSS (MiB) | Custom RSS (MiB) | Vitest / custom wall |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| react-query | `40991b1` | 449/0/0/0 = 449/0/0/0 | 6.89 | 7.23 | 252.7 | 1084.1 | 0.95x |
| vue-reactivity | `c4718f1` | 487/0/4/0 = 487/0/4/0 | 1.76 | 1.71 | 487.1 | 518.2 | 1.03x |
| zustand | `e76346b` | 289/0/0/0 = 289/0/0/0 | 2.64 | 2.71 | 176.6 | 658.9 | 0.97x |
| zod | `e330964` | 2898/0/0/0 = 2898/0/0/0 | 18.62 | 13.41 | 451.5 | 1161.3 | 1.39x |
| vite | `e89f649` | 161/0/0/0 = 161/0/0/0 | 1.72 | 2.18 | 265.4 | 616.0 | 0.79x |
| vueuse-server | `51bd204` | 2/0/0/0 = 2/0/0/0 | 0.61 | 0.74 | 183.9 | 256.0 | 0.82x |
| vueuse-unit | `51bd204` | 964/0/1/1 = 964/0/1/1 | 28.03 | 27.01 | 261.8 | 986.8 | 1.04x |

Table values are medians. A ratio above 1x means the custom runner was faster for that workload.

## Findings

- Lower custom runner wall time: vue-reactivity, zod, vueuse-unit.
- Higher custom runner wall time: react-query, zustand, vite, vueuse-server.

## Individual samples

### react-query (Vitest 5.0.5)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 7.11 | 33.60 | 6.32 | 250.2 | 449/0/0/0 | 0 |
| custom | 9.70 | 30.67 | 3.51 | 1084.1 | 449/0/0/0 | 0 |
| custom | 6.83 | 30.74 | 3.36 | 1095.2 | 449/0/0/0 | 0 |
| vitest | 6.89 | 32.98 | 5.58 | 252.7 | 449/0/0/0 | 0 |
| vitest | 6.79 | 32.67 | 5.12 | 253.7 | 449/0/0/0 | 0 |
| custom | 7.23 | 32.78 | 3.34 | 1081.8 | 449/0/0/0 | 0 |

### vue-reactivity (Vitest 4.1.12)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 1.78 | 5.29 | 0.91 | 490.9 | 487/0/4/0 | 0 |
| custom | 4.63 | 4.56 | 0.81 | 525.1 | 487/0/4/0 | 0 |
| custom | 1.71 | 4.40 | 0.91 | 510.7 | 487/0/4/0 | 0 |
| vitest | 1.59 | 4.90 | 0.88 | 487.1 | 487/0/4/0 | 0 |
| vitest | 1.76 | 5.64 | 0.79 | 486.5 | 487/0/4/0 | 0 |
| custom | 1.67 | 4.40 | 0.77 | 518.2 | 487/0/4/0 | 0 |

### zustand (Vitest 5.1.0)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 2.76 | 11.42 | 2.94 | 168.2 | 289/0/0/0 | 0 |
| custom | 2.71 | 10.34 | 1.65 | 658.9 | 289/0/0/0 | 0 |
| custom | 2.71 | 10.37 | 1.61 | 641.3 | 289/0/0/0 | 0 |
| vitest | 2.64 | 11.33 | 2.34 | 177.9 | 289/0/0/0 | 0 |
| vitest | 2.64 | 11.01 | 2.79 | 176.6 | 289/0/0/0 | 0 |
| custom | 2.72 | 10.28 | 1.69 | 670.8 | 289/0/0/0 | 0 |

### zod (Vitest 4.1.5)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 19.73 | 63.95 | 11.92 | 470.0 | 2898/0/0/0 | 0 |
| custom | 13.40 | 50.04 | 6.57 | 1183.9 | 2898/0/0/0 | 0 |
| custom | 16.27 | 49.56 | 6.98 | 1147.5 | 2898/0/0/0 | 0 |
| vitest | 16.24 | 61.89 | 11.84 | 451.5 | 2898/0/0/0 | 0 |
| vitest | 18.62 | 59.08 | 12.00 | 349.2 | 2898/0/0/0 | 0 |
| custom | 13.41 | 49.97 | 6.89 | 1161.3 | 2898/0/0/0 | 0 |

### vite (Vitest 5.1.2)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 1.73 | 3.54 | 1.13 | 265.4 | 161/0/0/0 | 0 |
| custom | 2.21 | 3.96 | 1.06 | 616.0 | 161/0/0/0 | 0 |
| custom | 2.17 | 3.90 | 0.96 | 605.3 | 161/0/0/0 | 0 |
| vitest | 1.60 | 3.37 | 0.99 | 265.7 | 161/0/0/0 | 0 |
| vitest | 1.72 | 3.65 | 1.13 | 254.6 | 161/0/0/0 | 0 |
| custom | 2.18 | 3.91 | 1.00 | 618.1 | 161/0/0/0 | 0 |

### vueuse-server (Vitest 5.1.0)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 0.61 | 0.74 | 0.23 | 182.4 | 2/0/0/0 | 0 |
| custom | 0.72 | 0.89 | 0.13 | 256.1 | 2/0/0/0 | 0 |
| custom | 0.76 | 0.94 | 0.14 | 249.5 | 2/0/0/0 | 0 |
| vitest | 0.63 | 0.84 | 0.16 | 185.9 | 2/0/0/0 | 0 |
| vitest | 0.60 | 0.78 | 0.18 | 183.9 | 2/0/0/0 | 0 |
| custom | 0.74 | 0.93 | 0.13 | 256.0 | 2/0/0/0 | 0 |

### vueuse-unit (Vitest 5.1.0)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 28.82 | 115.40 | 23.45 | 261.8 | 964/0/1/1 | 0 |
| custom | 26.49 | 104.01 | 10.92 | 997.1 | 964/0/1/1 | 0 |
| custom | 27.01 | 106.27 | 11.03 | 986.8 | 964/0/1/1 | 0 |
| vitest | 28.03 | 112.37 | 23.27 | 262.7 | 964/0/1/1 | 0 |
| vitest | 25.16 | 113.17 | 22.18 | 258.6 | 964/0/1/1 | 0 |
| custom | 27.18 | 107.23 | 11.24 | 982.6 | 964/0/1/1 | 0 |
