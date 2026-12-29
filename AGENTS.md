# Repository guidance

## Project

This repository implements a TypeScript and ESM test runner for Node and React projects. The runner is independent of Vitest; compatibility behavior and known limitations are documented in `VITEST-COMPATIBILITY.md`. Keep public behavior and documentation aligned when changing APIs or CLI options.

## Layout

- `src/` contains the runner, CLI, runtime, assertions, snapshots, and `vi` compatibility APIs.
- `test/` contains Node test-runner integration and microbenchmark scripts.
- `repro/` contains focused reproductions for runtime and compatibility issues.
- `benchmarks/` and `react-experimental-benchmarks/` contain performance workloads and reports.
- `README.md`, `VITEST-COMPATIBILITY.md`, and `FUNCTION-CALLS.md` describe usage, compatibility, and internal call paths.

## Development

- Use the repository's pinned package manager: `pnpm` (see `package.json`).
- Runtime requirements are Node 22.18+, 24+, or 26+.
- `pnpm build` type-checks and bundles the distributable into `dist/`.
- `pnpm typecheck` runs TypeScript without emitting output.
- `pnpm test` builds and runs the Node integration tests.
- `pnpm lint` and `pnpm format:check` check lint and formatting.
- Use the focused test file or reproduction related to a change when practical; benchmark scripts are for performance investigations, not correctness checks.

## Change guidance

- Follow the detailed code conventions in [CODE_STYLE.md](guidance/CODE_STYLE.md), including spacing, hot-path loops, naming, JSDoc, and comments.
- Preserve the runner's documented isolation, worker, module resolution, mocking, and snapshot semantics. These areas share runtime state and can have cross-file effects.
- Keep changes narrowly scoped and update relevant documentation when user-visible behavior changes.
- Add or update tests for behavior changes. Avoid changing benchmark workloads to address runtime correctness issues.
- Do not commit generated `dist/` output or temporary benchmark results unless the task specifically requires them.
