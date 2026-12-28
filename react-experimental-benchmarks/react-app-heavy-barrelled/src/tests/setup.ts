import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';

// Globals are off and files share a worker (isolate: false), so unmount rendered trees explicitly.
afterEach(() => {
  cleanup();
});
