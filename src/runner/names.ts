import type { Entry } from './types.js';

/**
 * Builds the root-to-leaf entry chain used for filtering and inherited modes.
 * @param entry Suite or test whose ancestry should be collected.
 * @returns Entries from the outermost named parent through `entry`.
 */
export function lineage(entry: Entry): Entry[] {
  if (!entry.parent?.name) {
    return [entry];
  }

  const entries: Entry[] = [];
  let current: Entry | undefined = entry;

  while (current) {
    entries.push(current);
    current = current.parent?.name ? current.parent : undefined;
  }

  entries.reverse();

  return entries;
}

/**
 * Returns the display name for a test or suite.
 * @param entry Entry whose nonempty ancestor names should be joined.
 * @returns A display name separated by ` > `.
 */
export function fullName(entry: Entry): string {
  let name = entry.name;
  let parent = entry.parent?.name ? entry.parent : undefined;

  while (parent) {
    name = name ? `${parent.name} > ${name}` : parent.name;
    parent = parent.parent?.name ? parent.parent : undefined;
  }

  return name;
}
