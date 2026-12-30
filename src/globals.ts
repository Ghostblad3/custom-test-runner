import type * as api from './index.js';

declare global {
  const afterAll: typeof api.afterAll;
  const afterEach: typeof api.afterEach;
  const assert: typeof api.assert;
  const beforeAll: typeof api.beforeAll;
  const beforeEach: typeof api.beforeEach;
  const describe: typeof api.describe;
  const expect: typeof api.expect;
  const it: typeof api.it;
  const onTestFinished: typeof api.onTestFinished;
  const suite: typeof api.suite;
  const test: typeof api.test;
  const vi: typeof api.vi;
  const vitest: typeof api.vitest;
}
