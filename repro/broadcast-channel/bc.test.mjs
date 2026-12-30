import { expect, it } from 'vitest';

it('delivers a BroadcastChannel message', async () => {
  const a = new BroadcastChannel('x');
  const b = new BroadcastChannel('x');
  const got = new Promise((resolve) => {
    b.onmessage = (e) => resolve(e.data);
  });
  a.postMessage('hi');
  expect(await got).toBe('hi');
  a.close();
  b.close();
});
