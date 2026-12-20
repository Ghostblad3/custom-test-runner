# Upstream test-runner benchmarks

Measured 2026-12-20T08:08:04.557Z with Node v26.15.0 on linux/x64 (12th Gen Intel(R) Core(TM) i5-12500H, 16 available logical CPUs).
3 sample(s) per runner, max 4 workers; runners and workloads never overlap.
Baseline uses each checkout’s installed Vitest. Starts alternate between runners across samples; each invocation gets a fresh Node compile-cache directory. OS caches are not cleared.

Wall time includes startup, collection, tests, and reporting. CPU is user + system time (see individual samples below).
RSS is GNU time’s peak resident set size for the largest process, not the sum of simultaneous child processes. Worker threads share their process RSS.
No JavaScript heap sampler or NODE_OPTIONS preload is used because preloading changes a V8-sensitive upstream test under the custom runner. Vitest writes JSON and the custom runner writes its usual text results to files.
Parity compares passed/failed/skipped/todo counts, with Vitest on the left and custom on the right. `vs` indicates missing counts or counts that vary between samples. Speedup is reported only when all runs pass with identical counts.
See the [bulk inline snapshot benchmarks](./perfvormance.md#bulk-inline-snapshot-updates) for update speed and JavaScript heap measurements.

| Suite | Revision | Parity (Vitest vs custom) | Vitest wall (s) | Custom wall (s) | Vitest RSS (MiB) | Custom RSS (MiB) | Vitest / custom wall |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| react-query | `40991b1` | 449/0/0/0 = 449/0/0/0 | 8.20 | 7.32 | 250.5 | 1101.6 | 1.12x |
| vue-reactivity | `c4718f1` | 487/0/4/0 = 487/0/4/0 | 1.75 | 1.82 | 491.7 | 515.5 | 0.96x |
| zustand | `e76346b` | 289/0/0/0 = 289/0/0/0 | 2.77 | 2.62 | 176.3 | 651.4 | 1.06x |
| zod | `e330964` | 2898/0/0/0 = 2898/0/0/0 | 17.78 | 16.84 | 401.4 | 1162.9 | 1.06x |
| vite | `e89f649` | 161/0/0/0 = 161/0/0/0 | 1.80 | 2.28 | 261.4 | 605.7 | 0.79x |
| vueuse-server | `51bd204` | 2/0/0/0 = 2/0/0/0 | 0.61 | 0.72 | 178.1 | 249.0 | 0.85x |
| vueuse-unit | `51bd204` | 964/0/1/1 = 964/0/1/1 | 33.62 | 33.49 | 265.9 | 964.1 | 1.00x |

Table values are medians. A ratio above 1x means the custom runner was faster for that workload.

## Findings

- Lower custom runner wall time: react-query, zustand, zod, vueuse-unit.
- Higher custom runner wall time: vue-reactivity, vite, vueuse-server.

## Individual samples

### react-query (Vitest 5.0.5)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 8.20 | 33.73 | 6.92 | 250.7 | 449/0/0/0 | 0 |
| custom | 7.32 | 33.06 | 4.16 | 1070.4 | 449/0/0/0 | 0 |
| custom | 7.09 | 32.99 | 3.60 | 1108.9 | 449/0/0/0 | 0 |
| vitest | 10.36 | 35.93 | 5.80 | 250.5 | 449/0/0/0 | 0 |
| vitest | 7.37 | 35.38 | 6.29 | 249.1 | 449/0/0/0 | 0 |
| custom | 7.59 | 35.05 | 3.48 | 1101.6 | 449/0/0/0 | 0 |

### vue-reactivity (Vitest 4.1.12)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 1.96 | 5.26 | 0.82 | 491.7 | 487/0/4/0 | 0 |
| custom | 1.85 | 5.47 | 0.83 | 512.8 | 487/0/4/0 | 0 |
| custom | 1.82 | 5.39 | 0.79 | 519.0 | 487/0/4/0 | 0 |
| vitest | 1.75 | 5.52 | 0.85 | 495.5 | 487/0/4/0 | 0 |
| vitest | 1.71 | 5.45 | 0.79 | 490.3 | 487/0/4/0 | 0 |
| custom | 1.67 | 4.72 | 0.85 | 515.5 | 487/0/4/0 | 0 |

### zustand (Vitest 5.1.0)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 3.52 | 12.34 | 3.21 | 170.5 | 289/0/0/0 | 0 |
| custom | 5.61 | 11.11 | 1.58 | 657.2 | 289/0/0/0 | 0 |
| custom | 2.46 | 10.36 | 1.44 | 651.4 | 289/0/0/0 | 0 |
| vitest | 2.77 | 11.62 | 2.93 | 178.8 | 289/0/0/0 | 0 |
| vitest | 2.69 | 11.62 | 2.77 | 176.3 | 289/0/0/0 | 0 |
| custom | 2.62 | 11.10 | 1.49 | 616.1 | 289/0/0/0 | 0 |

### zod (Vitest 4.1.5)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 17.28 | 65.14 | 12.48 | 401.4 | 2898/0/0/0 | 0 |
| custom | 16.84 | 53.50 | 6.90 | 1033.3 | 2898/0/0/0 | 0 |
| custom | 14.10 | 53.66 | 7.36 | 1162.9 | 2898/0/0/0 | 0 |
| vitest | 20.73 | 69.09 | 12.38 | 469.2 | 2898/0/0/0 | 0 |
| vitest | 17.78 | 68.41 | 11.96 | 394.1 | 2898/0/0/0 | 0 |
| custom | 17.83 | 56.29 | 7.14 | 1177.9 | 2898/0/0/0 | 0 |

### vite (Vitest 5.1.2)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 2.07 | 3.84 | 1.02 | 261.4 | 161/0/0/0 | 0 |
| custom | 2.54 | 4.65 | 1.35 | 605.7 | 161/0/0/0 | 0 |
| custom | 2.28 | 4.08 | 1.18 | 618.3 | 161/0/0/0 | 0 |
| vitest | 1.80 | 3.75 | 1.12 | 268.4 | 161/0/0/0 | 0 |
| vitest | 1.62 | 3.56 | 0.86 | 260.1 | 161/0/0/0 | 0 |
| custom | 2.24 | 4.19 | 1.10 | 602.4 | 161/0/0/0 | 0 |

### vueuse-server (Vitest 5.1.0)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 0.80 | 0.78 | 0.15 | 178.1 | 2/0/0/0 | 0 |
| custom | 0.72 | 0.99 | 0.09 | 248.7 | 2/0/0/0 | 0 |
| custom | 0.72 | 0.90 | 0.16 | 249.0 | 2/0/0/0 | 0 |
| vitest | 0.61 | 0.74 | 0.22 | 178.3 | 2/0/0/0 | 0 |
| vitest | 0.58 | 0.74 | 0.20 | 177.9 | 2/0/0/0 | 0 |
| custom | 0.77 | 0.97 | 0.18 | 249.6 | 2/0/0/0 | 0 |

### vueuse-unit (Vitest 5.1.0)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 30.04 | 120.41 | 24.18 | 266.5 | 964/0/1/1 | 0 |
| custom | 33.49 | 137.43 | 14.83 | 975.7 | 964/0/1/1 | 0 |
| custom | 33.76 | 138.00 | 14.56 | 946.4 | 964/0/1/1 | 0 |
| vitest | 33.62 | 138.59 | 25.77 | 265.9 | 964/0/1/1 | 0 |
| vitest | 36.07 | 150.72 | 27.94 | 261.2 | 964/0/1/1 | 0 |
| custom | 33.40 | 137.19 | 14.56 | 964.1 | 964/0/1/1 | 0 |
