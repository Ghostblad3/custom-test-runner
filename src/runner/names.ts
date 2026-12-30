import type { Entry } from './types.js';

/**
 * Builds the root-to-leaf entry chain used for filtering and inherited modes.
 * @param entry Suite or test whose ancestry should be collected.
 * @returns Entries from the outermost named parent through `entry`.
 */
export function lineage(entry: Entry): Entry[] {
  return entry.parent?.name ? [...lineage(entry.parent), entry] : [entry];
}

/**
 * Returns the display name for a test or suite.
 * @param entry Entry whose nonempty ancestor names should be joined.
 * @returns A display name separated by ` > `.
 */
export function fullName(entry: Entry): string {
  const entries = lineage(entry);
  const names: string[] = [];

  for (let i = 0, n = entries.length; i < n; i++) {
    const name = entries[i].name;

    if (name) names.push(name);
  }

  return names.join(' > ');
}
