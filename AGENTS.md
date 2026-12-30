# Repository guidance

## Project

This repository implements a TypeScript and ESM test runner for Node and React projects. The runner is independent of Vitest; compatibility behavior and known limitations are documented in `VITEST-COMPATIBILITY.md`. Keep public behavior and documentation aligned when changing APIs or CLI options.

## Layout

- `src/` contains the runner, CLI, runtime, assertions, snapshots, and `vi` compatibility APIs.
- `test/` contains Node test-runner integration and microbenchmark scripts.
- `repro/` contains focused reproductions for runtime and compatibility issues.
- `benchmarks/` and `react-experimental-benchmarks/` contain performance workloads and reports.
- `README.md`, `VITEST-COMPATIBILITY.md`, and `FUNCTION-CALLS.md` describe usage, compatibility, and internal call paths.

### Source structure

Keep the top level of `src/` small. It holds the package entry point (`index.ts`), CLI entry point (`cli.ts`), public configuration (`config.ts`), and global type declarations (`globals.ts`). Put implementation code in the relevant domain folder:

- `assertion/`: assertion APIs, matcher execution, equality, and matcher implementations.
- `cli/`: command configuration, discovery, execution, reporting, and worker coordination.
- `modules/`: module loading, resolution, mock discovery, and mock transformations.
- `runner/`: test and suite APIs, collection, execution, runner state, and runner-specific types and helpers.
- `runtime/`: per-file runtime, environments, worker entry point and protocol, and VM implementation.
- `snapshots/`: snapshot management, inline updates, and legacy snapshot handling.
- `vi/`: mocking and spy APIs, timers, and related compatibility utilities.
- `api-spec/`: the API specification.

Place new code beside the domain it serves, adding nested folders when they clarify a cohesive responsibility. Use descriptive file names; group shared domain constants or types in `constants.ts` or `types.ts` when that improves clarity, and give helpers specific names rather than collecting unrelated code in a generic `utils.ts`. Import directly from the defining module instead of adding barrel files. Keep `src/index.ts` as the public package entry point.

Runtime state is shared across the bundled entry modules. When moving a module or changing imports, update `rolldown.config.mjs` as needed so runtime imports and the public entry point continue to use the same instances. Preserve the package exports and CLI output paths, and update tests and documentation that reference moved files.

## Development

- Use the repository's pinned package manager: `pnpm` (see `package.json`).
- Runtime requirements are Node 22.18+, 24+, or 26+.
- `pnpm build` type-checks and bundles the distributable into `dist/`.
- `pnpm typecheck` runs tsrs without emitting output.
- `pnpm test` builds and runs the Node integration tests.
- `pnpm lint` and `pnpm format:check` check lint and formatting.
- Use the focused test file or reproduction related to a change when practical; benchmark scripts are for performance investigations, not correctness checks.

## Change guidance

- Follow the detailed code conventions in [CODE_STYLE.md](guidance/CODE_STYLE.md), including spacing, hot-path loops, naming, JSDoc, and comments.
- Preserve the runner's documented isolation, worker, module resolution, mocking, and snapshot semantics. These areas share runtime state and can have cross-file effects.
- Keep changes narrowly scoped and update relevant documentation when user-visible behavior changes.
- Add or update tests for behavior changes. Avoid changing benchmark workloads to address runtime correctness issues.
- Do not commit generated `dist/` output or temporary benchmark results unless the task specifically requires them.
