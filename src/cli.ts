#!/usr/bin/env node
import { enableCompileCache } from 'node:module';
import { startPrewarm } from './cli/prewarm.js';

enableCompileCache();
// Spawn the first worker before the heavy imports below so its startup overlaps them.
const prewarmed = startPrewarm(process.argv.slice(2));

try {
  const { main } = await import('./cli/main.js');

  await main(prewarmed);
} catch (error) {
  const { errorText } = await import('./cli/config.js');

  process.stderr.write(`${errorText(error)}\n`);
  process.exitCode = 1;
} finally {
  await prewarmed?.discard();
}
