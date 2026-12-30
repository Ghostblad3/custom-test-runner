import { it, expect } from 'vitest';
it('b sees no leaked global', () => expect(globalThis.__leak).toBeUndefined());
