# Upstream test-runner benchmarks

Measured 2026-12-19T16:44:15.727Z with Node v26.15.0 on linux/x64 (12th Gen Intel(R) Core(TM) i5-12500H, 16 available logical CPUs).
1 sample(s) per runner, max 2 workers; runners and workloads never overlap.
Baseline uses each checkout’s installed Vitest. Starts alternate between runners across samples; each invocation gets a fresh Node compile-cache directory. OS caches are not cleared.

Wall time includes startup, collection, tests, and reporting. CPU is user + system time (see individual samples below).
RSS is GNU time’s peak resident set size for the largest process, not the sum of simultaneous child processes. Worker threads share their process RSS.
No JavaScript heap sampler or NODE_OPTIONS preload is used because preloading changes a V8-sensitive upstream test under the custom runner. Vitest writes JSON and the custom runner writes its usual text results to files.
Parity compares passed/failed/skipped/todo counts, with Vitest on the left and custom on the right. `vs` indicates missing counts or counts that vary between samples. Speedup is reported only when all runs pass with identical counts.
See the [bulk inline snapshot benchmarks](./perfvormance.md#bulk-inline-snapshot-updates) for update speed and JavaScript heap measurements.

| Suite | Revision | Parity (Vitest vs custom) | Vitest wall (s) | Custom wall (s) | Vitest RSS (MiB) | Custom RSS (MiB) | Vitest / custom wall |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| react-query | `40991b1` | 449/0/0/0 = 449/0/0/0 | 13.46 | 9.97 | 253.0 | 756.6 | 1.35x |
| vue-reactivity | `c4718f1` | 487/0/4/0 = 487/0/4/0 | 2.14 | 2.10 | 411.7 | 475.5 | 1.02x |
| zustand | `e76346b` | 289/0/0/0 = 289/0/0/0 | 3.82 | 3.62 | 179.8 | 482.2 | 1.06x |
| zod | `e330964` | 2898/0/0/0 = 2898/0/0/0 | 29.34 | 23.11 | 474.3 | 958.1 | 1.27x |
| vite | `e89f649` | 161/0/0/0 = 161/0/0/0 | 1.67 | 2.88 | 258.9 | 719.2 | 0.58x |
| vueuse-server | `51bd204` | 2/0/0/0 = 2/0/0/0 | 0.64 | 0.73 | 178.1 | 252.5 | 0.88x |
| vueuse-unit | `51bd204` | 964/0/1/1 = 964/0/1/1 | 45.35 | 45.01 | 243.7 | 683.4 | 1.01x |

Table values are medians. A ratio above 1x means the custom runner was faster for that workload.

## Findings

- Lower custom runner wall time: react-query, vue-reactivity, zustand, zod, vueuse-unit.
- Higher custom runner wall time: vite, vueuse-server.
- These are single-run observations, not stable performance estimates.

## Individual samples

### react-query (Vitest 5.0.5)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 13.46 | 25.80 | 4.61 | 253.0 | 449/0/0/0 | 0 |
| custom | 9.97 | 25.61 | 2.57 | 756.6 | 449/0/0/0 | 0 |

### vue-reactivity (Vitest 4.1.12)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 2.14 | 4.39 | 0.70 | 411.7 | 487/0/4/0 | 0 |
| custom | 2.10 | 3.87 | 0.63 | 475.5 | 487/0/4/0 | 0 |

### zustand (Vitest 5.1.0)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 3.82 | 8.71 | 1.97 | 179.8 | 289/0/0/0 | 0 |
| custom | 3.62 | 8.10 | 1.28 | 482.2 | 289/0/0/0 | 0 |

### zod (Vitest 4.1.5)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 29.34 | 51.46 | 9.53 | 474.3 | 2898/0/0/0 | 0 |
| custom | 23.11 | 40.26 | 5.08 | 958.1 | 2898/0/0/0 | 0 |

### vite (Vitest 5.1.2)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 1.67 | 2.74 | 0.95 | 258.9 | 161/0/0/0 | 0 |
| custom | 2.88 | 4.36 | 1.06 | 719.2 | 161/0/0/0 | 0 |

### vueuse-server (Vitest 5.1.0)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 0.64 | 0.82 | 0.18 | 178.1 | 2/0/0/0 | 0 |
| custom | 0.73 | 0.90 | 0.18 | 252.5 | 2/0/0/0 | 0 |

### vueuse-unit (Vitest 5.1.0)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 45.35 | 92.08 | 19.27 | 243.7 | 964/0/1/1 | 0 |
| custom | 45.01 | 91.45 | 9.10 | 683.4 | 964/0/1/1 | 0 |
