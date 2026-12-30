import { it, expect } from 'vitest';
globalThis.__leak = 'set by a'; // leaks into any later file in the same worker
it('a', () => expect(1).toBe(1));
