// Preloaded into every Node process via NODE_OPTIONS=--import (see package.json scripts).
// Caches compiled JS so later runs, including Vitest worker processes, skip re-parsing.
import { enableCompileCache } from 'node:module';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const cacheDir = join(fileURLToPath(new URL('..', import.meta.url)), 'node_modules', '.cache', 'node-compile');
enableCompileCache(cacheDir);
