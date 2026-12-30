#!/usr/bin/env node
import { enableCompileCache } from 'node:module';
import { startPrewarm } from './cli/prewarm.js';

enableCompileCache();
// Start environment discovery while the CLI's heavy imports load.
const prewarm = startPrewarm(process.argv.slice(2));
let prewarmed: Awaited<typeof prewarm>;

try {
  const [{ main }, worker] = await Promise.all([import('./cli/main.js'), prewarm]);

  prewarmed = worker;
  await main(prewarmed);
} catch (error) {
  const { errorText } = await import('./cli/config.js');

  process.stderr.write(`${errorText(error)}\n`);
  process.exitCode = 1;
} finally {
  await (prewarmed ?? (await prewarm.catch(() => undefined)))?.discard();
}
