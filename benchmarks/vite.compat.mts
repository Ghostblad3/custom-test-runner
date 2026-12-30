import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import config from '../../vite/vitest.config.ts';

export default {
  ...config,
  ssr: { external: ['vite', pathToFileURL(resolve('packages/vite/dist/node/index.js')).href] },
};
