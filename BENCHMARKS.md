# Upstream test-runner benchmarks

Measured 2026-12-20T17:29:03.090Z with Node v26.15.0 on linux/x64 (12th Gen Intel(R) Core(TM) i5-12500H, 16 available logical CPUs).
3 sample(s) per runner, max 4 workers; runners and workloads never overlap.
Baseline uses each checkout’s installed Vitest. Starts alternate between runners across samples; each invocation gets a fresh Node compile-cache directory. OS caches are not cleared.

Wall time includes startup, collection, tests, and reporting. CPU is user + system time (see individual samples below).
RSS is GNU time’s peak resident set size for the largest process, not the sum of simultaneous child processes. Worker threads share their process RSS.
No JavaScript heap sampler or NODE_OPTIONS preload is used because preloading changes a V8-sensitive upstream test under the custom runner. Vitest writes JSON and the custom runner writes its usual text results to files.
Parity compares passed/failed/skipped/todo counts, with Vitest on the left and custom on the right. `vs` indicates missing counts or counts that vary between samples. Speedup is reported only when all runs pass with identical counts.
See the [bulk inline snapshot benchmarks](./perfvormance.md#bulk-inline-snapshot-updates) for update speed and JavaScript heap measurements.

| Suite | Revision | Parity (Vitest vs custom) | Vitest wall (s) | Custom wall (s) | Vitest RSS (MiB) | Custom RSS (MiB) | Vitest / custom wall |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| react-query | `40991b1` | 449/0/0/0 = 449/0/0/0 | 6.63 | 6.20 | 255.4 | 1137.6 | 1.07x |
| vue-reactivity | `c4718f1` | 487/0/4/0 = 487/0/4/0 | 1.58 | 1.39 | 495.2 | 494.6 | 1.14x |
| zustand | `e76346b` | 289/0/0/0 = 289/0/0/0 | 2.58 | 1.90 | 175.7 | 711.5 | 1.36x |
| zod | `e330964` | 2898/0/0/0 != 2897/1/0/0 | 17.81 | 10.43 | 490.5 | 1139.7 | not comparable |
| vite | `e89f649` | 161/0/0/0 = 161/0/0/0 | 1.59 | 2.16 | 268.0 | 617.2 | 0.74x |
| vueuse-server | `51bd204` | 2/0/0/0 = 2/0/0/0 | 0.60 | 0.69 | 178.2 | 245.3 | 0.87x |
| vueuse-unit | `51bd204` | 964/0/1/1 = 964/0/1/1 | 28.19 | 21.18 | 260.3 | 980.8 | 1.33x |

Table values are medians. A ratio above 1x means the custom runner was faster for that workload.

## Findings

- Lower custom runner wall time: react-query, vue-reactivity, zustand, vueuse-unit.
- Higher custom runner wall time: vite, vueuse-server.
- Not comparable because counts or exit statuses differ, or no tests passed: zod.

## Individual samples

### react-query (Vitest 5.0.5)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 6.62 | 31.07 | 6.09 | 250.8 | 449/0/0/0 | 0 |
| custom | 6.09 | 27.70 | 3.26 | 1164.5 | 449/0/0/0 | 0 |
| custom | 9.72 | 28.17 | 3.31 | 1137.6 | 449/0/0/0 | 0 |
| vitest | 6.64 | 31.86 | 5.67 | 256.0 | 449/0/0/0 | 0 |
| vitest | 6.63 | 32.15 | 5.87 | 255.4 | 449/0/0/0 | 0 |
| custom | 6.20 | 28.98 | 2.77 | 1117.9 | 449/0/0/0 | 0 |

### vue-reactivity (Vitest 4.1.12)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 1.58 | 5.00 | 0.80 | 493.3 | 487/0/4/0 | 0 |
| custom | 1.34 | 2.88 | 0.77 | 492.5 | 487/0/4/0 | 0 |
| custom | 1.39 | 3.20 | 0.50 | 494.6 | 487/0/4/0 | 0 |
| vitest | 1.57 | 4.90 | 0.78 | 510.3 | 487/0/4/0 | 0 |
| vitest | 5.22 | 4.91 | 1.00 | 495.2 | 487/0/4/0 | 0 |
| custom | 1.43 | 3.23 | 0.63 | 498.3 | 487/0/4/0 | 0 |

### zustand (Vitest 5.1.0)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 2.62 | 11.15 | 2.74 | 175.7 | 289/0/0/0 | 0 |
| custom | 2.04 | 8.64 | 1.08 | 722.0 | 289/0/0/0 | 0 |
| custom | 1.88 | 8.19 | 0.79 | 711.5 | 289/0/0/0 | 0 |
| vitest | 2.58 | 10.79 | 3.05 | 174.6 | 289/0/0/0 | 0 |
| vitest | 2.52 | 10.84 | 2.61 | 176.1 | 289/0/0/0 | 0 |
| custom | 1.90 | 8.12 | 0.83 | 701.3 | 289/0/0/0 | 0 |

### zod (Vitest 4.1.5)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 17.81 | 56.38 | 11.05 | 490.5 | 2898/0/0/0 | 0 |
| custom | 10.43 | 29.37 | 4.93 | 1148.3 | 2897/1/0/0 | 1 |
| custom | 10.36 | 30.22 | 4.29 | 1116.5 | 2897/1/0/0 | 1 |
| vitest | 19.04 | 62.78 | 10.62 | 520.8 | 2898/0/0/0 | 0 |
| vitest | 16.21 | 61.98 | 11.27 | 471.0 | 2898/0/0/0 | 0 |
| custom | 13.56 | 30.43 | 4.89 | 1139.7 | 2897/1/0/0 | 1 |

- custom: packages/zod/src/v4/classic/tests/error.test.ts > safeParse builds the error on first read > result keeps fast properties

### vite (Vitest 5.1.2)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 1.57 | 3.29 | 0.99 | 270.8 | 161/0/0/0 | 0 |
| custom | 2.18 | 3.88 | 1.01 | 635.4 | 161/0/0/0 | 0 |
| custom | 2.12 | 3.77 | 1.04 | 617.2 | 161/0/0/0 | 0 |
| vitest | 1.59 | 3.39 | 0.90 | 262.1 | 161/0/0/0 | 0 |
| vitest | 1.66 | 3.65 | 0.90 | 268.0 | 161/0/0/0 | 0 |
| custom | 2.16 | 3.73 | 1.17 | 608.1 | 161/0/0/0 | 0 |

### vueuse-server (Vitest 5.1.0)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 0.58 | 0.69 | 0.25 | 182.3 | 2/0/0/0 | 0 |
| custom | 0.69 | 0.83 | 0.15 | 246.3 | 2/0/0/0 | 0 |
| custom | 0.69 | 0.79 | 0.18 | 245.3 | 2/0/0/0 | 0 |
| vitest | 0.60 | 0.80 | 0.13 | 178.2 | 2/0/0/0 | 0 |
| vitest | 0.60 | 0.78 | 0.18 | 176.3 | 2/0/0/0 | 0 |
| custom | 0.67 | 0.80 | 0.16 | 241.3 | 2/0/0/0 | 0 |

### vueuse-unit (Vitest 5.1.0)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 28.36 | 114.95 | 22.63 | 261.0 | 964/0/1/1 | 0 |
| custom | 21.18 | 78.37 | 7.37 | 970.6 | 964/0/1/1 | 0 |
| custom | 18.64 | 78.72 | 7.93 | 980.8 | 964/0/1/1 | 0 |
| vitest | 27.98 | 112.56 | 22.81 | 260.3 | 964/0/1/1 | 0 |
| vitest | 28.19 | 112.86 | 22.67 | 258.0 | 964/0/1/1 | 0 |
| custom | 21.27 | 78.18 | 8.10 | 995.4 | 964/0/1/1 | 0 |
