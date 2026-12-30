import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fullName } from '../dist/runner/names.js';
import type { Entry, Suite } from '../src/runner/types.js';

test('builds display names through named parents and stops at an empty parent', () => {
  const root = { name: '', mode: 'run' } as Suite;
  const outer = { name: 'outer', mode: 'run', parent: root } as Suite;
  const inner = { name: 'inner', mode: 'run', parent: outer } as Suite;
  const unnamed = { name: '', mode: 'run', parent: inner } as Suite;

  assert.equal(fullName({ name: 'test', mode: 'run', parent: inner }), 'outer > inner > test');
  assert.equal(fullName({ name: '', mode: 'run', parent: inner }), 'outer > inner');
  assert.equal(fullName({ name: 'test', mode: 'run', parent: unnamed }), 'test');
  assert.equal(fullName({ name: '', mode: 'run' } satisfies Entry), '');
});
