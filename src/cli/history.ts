import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';

/**
 * Assigns files to slots by longest-processing-time on the last run's durations; each slot keeps sorted order.
 * @param historyFile Path to the duration history file.
 * @param files Test file paths to process.
 * @param width Number of worker slots to schedule.
 * @returns A schedule when history is available, otherwise undefined.
 */
export async function planScheduleFromHistory(
  historyFile: string,
  files: string[],
  width: number,
): Promise<{ slots: number[][] } | undefined> {
  let history: Record<string, number> = {};

  try {
    history = JSON.parse(await readFile(historyFile, 'utf8'));
  } catch {}
  const knownDurations: number[] = [];

  for (let i = 0, n = files.length; i < n; i++) {
    const duration = history[files[i]];

    if (typeof duration === 'number') {
      knownDurations.push(duration);
    }
  }
  if (!knownDurations.length) {
    return undefined;
  }
  const averageDuration = knownDurations.reduce((a, b) => a + b, 0) / knownDurations.length;
  const cost = files.map((file) => history[file] ?? averageDuration);
  const order = files.map((_, i) => i).sort((a, b) => cost[b] - cost[a] || a - b);
  const slotLoads = Array.from({ length: width }, () => 0);
  const slots: number[][] = Array.from({ length: width }, () => []);

  for (const index of order) {
    let target = 0;

    for (let k = 1; k < width; k++) {
      if (slotLoads[k] < slotLoads[target]) {
        target = k;
      }
    }
    slotLoads[target] += cost[index];
    slots[target].push(index);
  }
  for (const slot of slots) {
    slot.sort((a, b) => a - b);
  }

  return { slots };
}

/**
 * Merges this run's per-file durations, keyed by absolute path, into the history file.
 * @param historyFile Path to the duration history file.
 * @param files Test file paths to process.
 * @param durations Per-file durations aligned with the file list.
 * @returns A promise that resolves after the history is saved.
 */
export async function saveDurationHistory(
  historyFile: string,
  files: string[],
  durations: (number | undefined)[],
): Promise<void> {
  let history: Record<string, number> = {};

  try {
    history = JSON.parse(await readFile(historyFile, 'utf8'));
  } catch {}
  files.forEach((file, i) => {
    const ms = durations[i];

    if (ms !== undefined) {
      history[file] = ms;
    }
  });
  await mkdir(dirname(historyFile), { recursive: true });
  await writeFile(historyFile, JSON.stringify(history));
}
