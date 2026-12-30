// Minimal repro: a "component" that saves its dirty state when unmounted.
// Test A leaves it mounted; the save that unmount triggers must not show up in test B.
import { test, expect, vi, afterEach } from 'vitest';

const save = vi.fn(() => Promise.resolve({ ok: true }));
let mounted = [];

function mount() {
  const component = {
    dirty: false,
    unmount() {
      if (!this.dirty) {
        return;
      }
      // Save-on-leave: the save starts after an await, as the real hook's does.
      // The next test checks that this detached save settles before it runs.
      void Promise.resolve().then(() => save(this.version));
    },
    version: 3,
  };
  mounted.push(component);
  return component;
}

afterEach(() => {
  for (const c of mounted) {
    c.unmount();
  }
  mounted = [];
  vi.clearAllMocks();
});

test('A: leaves a dirty component mounted', () => {
  mount().dirty = true;
});

test('B: expects no saves', async () => {
  await new Promise((r) => setTimeout(r, 10));
  expect(save).toHaveBeenCalledTimes(0);
});
