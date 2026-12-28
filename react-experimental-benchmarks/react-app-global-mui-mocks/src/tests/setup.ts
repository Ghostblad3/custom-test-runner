import { afterEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';
import { muiMocks } from './muiMocks';

// Replace @mui/material with the lightweight versions in ./muiMocks.tsx for all tests.
vi.mock('@mui/material', () => muiMocks);

// Globals are off and files share a worker (isolate: false), so unmount rendered trees explicitly.
afterEach(() => {
  cleanup();
});
