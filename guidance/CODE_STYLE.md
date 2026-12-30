# Code style

These conventions apply across the repository. Follow them when writing or editing code.

## Readability and spacing

End statements with semicolons. Oxfmt enforces this convention.

Do not stack statements. Separate statements with a blank line:

- Before every `return`, `throw`, `if`, `for`, `while`, `try`, `switch`, function, and class.
- After every `if`, `for`, `while`, `try`, `switch`, other block, and multi-line statement.
- After a `const`/`let` declaration group, before the next non-declaration statement.

Consecutive imports, consecutive `const`/`let` declarations, consecutive single-line expression statements, and consecutive single-line `if` guards may stay together.

```ts
const hooks = suite.hooks[type];

for (let i = 0, n = hooks.length; i < n; i++) {
  const { callback, timeout } = hooks[i];

  try {
    await within(callback, timeout ?? hookTimeout, type);
  } catch (error) {
    errors.push(error);
  }
}

return errors;
```

## Names and documentation

- Choose function and variable names that state their purpose precisely. Avoid vague names when a more descriptive name makes the value or action clear.
- Add JSDoc to every function, including internal functions. Describe the function's purpose, document each parameter with `@param`, and document its return type and value with `@returns`. Include relevant behavior, and keep the documentation accurate as the implementation changes.

## Comments

- Comment only where the code needs clarification.
- Inside functions, explain why a non-obvious step or constraint is necessary. Prefer rationale and invariants over comments that merely restate what the code does.
- Document edge cases the code handles, especially when the handling or expected behavior is not clear from the code itself.

## Performance and hot-path loops

- Write performant code. Consider allocations, repeated work, and hot paths, especially in test execution and module loading. Prefer clear, measured improvements over speculative complexity.
- Per-test and per-suite code (`src/runner/`, `src/cli/execution.ts`) uses indexed loops with the length cached:

  ```ts
  for (let i = 0, n = items.length; i < n; i++) {
    const item = items[i];
  }
  ```

- Do not use `.entries()`, `forEach`, or `for...in` on arrays in these hot paths. The loop benchmark documents the measured difference.
- Prefer a reverse indexed loop over `.reverse()`, which mutates the array.
- Keep `for...of` for Map, Set, generators, `Object.entries`, and code that runs once. Native collections are already fast.
- Verify hot-path loop changes with `pnpm bench:micro:loops` and `pnpm test`.
- Use benchmark scripts when evaluating performance-sensitive changes.
