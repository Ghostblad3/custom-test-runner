---
name: code-style
description: Code style rules for this repo's TypeScript in src/. Use when writing or editing any file under src/.
---

# Code style for `src/`

## Blank lines between statements

Do not stack statements. Separate them with a blank line:

- Before every `return`, `throw`, `if`, `for`, `while`, `try`, `switch`, function and class.
- After every `if`, `for`, `while`, `try`, `switch`, other block and multi-line statement.
- After a `const`/`let` declaration group, before the next non-declaration statement.

Allowed without a blank line: consecutive imports, consecutive `const`/`let` declarations, consecutive single-line expression statements, and consecutive single-line `if` guards.

```ts
const hooks = suite.hooks[type]

for (let i = 0, n = hooks.length; i < n; i++) {
  const { callback, timeout } = hooks[i]

  try {
    await within(callback, timeout ?? hookTimeout, type)
  } catch (error) {
    errors.push(error)
  }
}

return errors
```

## Loops on hot paths

Per-test and per-suite code (`src/runner/`, `src/cli/execution.ts`) uses indexed loops with the length cached:

```ts
for (let i = 0, n = items.length; i < n; i++) {
  const item = items[i]
}
```

- Do not use `.entries()`, `forEach`, or `for...in` on arrays (9-60x slower in `pnpm bench:micro:loops`).
- Prefer a reverse indexed loop over `.reverse()`, which mutates the array.
- Keep `for...of` for Map, Set, generators, `Object.entries`, and code that runs once. Native collections are already fast.

Verify any loop change with `pnpm bench:micro:loops` and `pnpm test`.

## Comments

Only comment code that needs clarification.
