# Upstream test-runner benchmarks

Measured 2026-12-19T17:02:15.898Z with Node v26.15.0 on linux/x64 (12th Gen Intel(R) Core(TM) i5-12500H, 16 available logical CPUs).
3 sample(s) per runner, max 2 workers; runners and workloads never overlap.
Baseline uses each checkout’s installed Vitest. Starts alternate between runners across samples; each invocation gets a fresh Node compile-cache directory. OS caches are not cleared.

Wall time includes startup, collection, tests, and reporting. CPU is user + system time (see individual samples below).
RSS is GNU time’s peak resident set size for the largest process, not the sum of simultaneous child processes. Worker threads share their process RSS.
No JavaScript heap sampler or NODE_OPTIONS preload is used because preloading changes a V8-sensitive upstream test under the custom runner. Vitest writes JSON and the custom runner writes its usual text results to files.
Parity compares passed/failed/skipped/todo counts, with Vitest on the left and custom on the right. `vs` indicates missing counts or counts that vary between samples. Speedup is reported only when all runs pass with identical counts.
See the [bulk inline snapshot benchmarks](./perfvormance.md#bulk-inline-snapshot-updates) for update speed and JavaScript heap measurements.

| Suite | Revision | Parity (Vitest vs custom) | Vitest wall (s) | Custom wall (s) | Vitest RSS (MiB) | Custom RSS (MiB) | Vitest / custom wall |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| react-query | `40991b1` | 449/0/0/0 = 449/0/0/0 | 9.64 | 9.34 | 252.1 | 747.1 | 1.03x |
| vue-reactivity | `c4718f1` | 487/0/4/0 = 487/0/4/0 | 2.07 | 1.98 | 412.8 | 465.3 | 1.05x |
| zustand | `e76346b` | 289/0/0/0 = 289/0/0/0 | 3.41 | 3.43 | 181.8 | 493.5 | 0.99x |
| zod | `e330964` | 2898/0/0/0 = 2898/0/0/0 | 28.12 | 19.27 | 467.9 | 994.4 | 1.46x |
| vite | `e89f649` | 161/0/0/0 = 161/0/0/0 | 1.66 | 2.20 | 262.2 | 645.1 | 0.75x |
| vueuse-server | `51bd204` | 2/0/0/0 = 2/0/0/0 | 0.61 | 0.76 | 183.7 | 249.0 | 0.80x |
| vueuse-unit | `51bd204` | 964/0/1/1 = 964/0/1/1 | 42.81 | 39.34 | 260.9 | 688.0 | 1.09x |

Table values are medians. A ratio above 1x means the custom runner was faster for that workload.

## Findings

- Lower custom runner wall time: react-query, vue-reactivity, zod, vueuse-unit.
- Higher custom runner wall time: zustand, vite, vueuse-server.

## Individual samples

### react-query (Vitest 5.0.5)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 9.38 | 22.76 | 4.01 | 250.3 | 449/0/0/0 | 0 |
| custom | 9.26 | 23.81 | 2.37 | 730.4 | 449/0/0/0 | 0 |
| custom | 9.34 | 23.83 | 2.55 | 754.0 | 449/0/0/0 | 0 |
| vitest | 13.97 | 23.59 | 4.11 | 252.1 | 449/0/0/0 | 0 |
| vitest | 9.64 | 23.53 | 4.14 | 254.1 | 449/0/0/0 | 0 |
| custom | 9.59 | 24.93 | 2.14 | 747.1 | 449/0/0/0 | 0 |

### vue-reactivity (Vitest 4.1.12)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 2.07 | 4.19 | 0.76 | 420.5 | 487/0/4/0 | 0 |
| custom | 1.98 | 3.58 | 0.63 | 465.3 | 487/0/4/0 | 0 |
| custom | 1.95 | 3.57 | 0.62 | 452.1 | 487/0/4/0 | 0 |
| vitest | 2.07 | 4.35 | 0.68 | 412.8 | 487/0/4/0 | 0 |
| vitest | 1.92 | 4.09 | 0.58 | 405.5 | 487/0/4/0 | 0 |
| custom | 4.90 | 3.80 | 0.41 | 468.2 | 487/0/4/0 | 0 |

### zustand (Vitest 5.1.0)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 3.57 | 8.15 | 1.74 | 181.8 | 289/0/0/0 | 0 |
| custom | 3.55 | 8.25 | 0.90 | 494.4 | 289/0/0/0 | 0 |
| custom | 3.39 | 7.82 | 1.03 | 493.5 | 289/0/0/0 | 0 |
| vitest | 3.41 | 8.28 | 1.31 | 181.5 | 289/0/0/0 | 0 |
| vitest | 3.40 | 8.09 | 1.53 | 181.8 | 289/0/0/0 | 0 |
| custom | 3.43 | 7.93 | 1.02 | 483.1 | 289/0/0/0 | 0 |

### zod (Vitest 4.1.5)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 28.12 | 48.62 | 8.92 | 426.6 | 2898/0/0/0 | 0 |
| custom | 22.31 | 39.00 | 4.80 | 944.1 | 2898/0/0/0 | 0 |
| custom | 19.07 | 38.87 | 4.56 | 994.4 | 2898/0/0/0 | 0 |
| vitest | 27.97 | 48.85 | 8.74 | 467.9 | 2898/0/0/0 | 0 |
| vitest | 28.21 | 48.82 | 8.93 | 494.1 | 2898/0/0/0 | 0 |
| custom | 19.27 | 38.06 | 5.18 | 1094.9 | 2898/0/0/0 | 0 |

### vite (Vitest 5.1.2)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 1.66 | 2.80 | 0.81 | 265.4 | 161/0/0/0 | 0 |
| custom | 2.20 | 3.40 | 0.96 | 645.1 | 161/0/0/0 | 0 |
| custom | 2.18 | 3.36 | 0.99 | 641.6 | 161/0/0/0 | 0 |
| vitest | 4.47 | 2.76 | 0.71 | 262.2 | 161/0/0/0 | 0 |
| vitest | 1.53 | 2.67 | 0.79 | 260.0 | 161/0/0/0 | 0 |
| custom | 2.33 | 3.46 | 1.12 | 654.4 | 161/0/0/0 | 0 |

### vueuse-server (Vitest 5.1.0)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 0.69 | 0.81 | 0.24 | 183.7 | 2/0/0/0 | 0 |
| custom | 0.76 | 0.93 | 0.14 | 252.1 | 2/0/0/0 | 0 |
| custom | 0.86 | 1.16 | 0.11 | 249.0 | 2/0/0/0 | 0 |
| vitest | 0.61 | 0.75 | 0.21 | 173.6 | 2/0/0/0 | 0 |
| vitest | 0.61 | 0.80 | 0.15 | 184.9 | 2/0/0/0 | 0 |
| custom | 0.75 | 0.90 | 0.20 | 248.5 | 2/0/0/0 | 0 |

### vueuse-unit (Vitest 5.1.0)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 42.81 | 86.85 | 17.72 | 260.9 | 964/0/1/1 | 0 |
| custom | 39.74 | 83.69 | 9.19 | 676.6 | 964/0/1/1 | 0 |
| custom | 39.34 | 83.92 | 8.21 | 688.0 | 964/0/1/1 | 0 |
| vitest | 41.88 | 84.77 | 17.96 | 255.8 | 964/0/1/1 | 0 |
| vitest | 46.20 | 88.81 | 17.76 | 260.9 | 964/0/1/1 | 0 |
| custom | 39.01 | 83.16 | 8.37 | 693.8 | 964/0/1/1 | 0 |
