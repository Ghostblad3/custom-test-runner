import { AsyncLocalStorage } from 'node:async_hooks';
import type { AssertionContext, Suite } from './types.js';

/** Carries assertion and cleanup state through each test's asynchronous work. */
export const assertions = new AsyncLocalStorage<AssertionContext>();

/** Tracks the suite currently collecting tests and hooks. */
export const taskScope = new AsyncLocalStorage<Suite>();
