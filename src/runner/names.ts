import type { Entry } from './types.js'

/** Builds the root-to-leaf entry chain used for filtering and inherited modes. */
export function lineage(entry: Entry): Entry[] {
  return entry.parent?.name ? [...lineage(entry.parent), entry] : [entry]
}

/** Returns the display name for a test or suite. */
export function fullName(entry: Entry): string {
  return lineage(entry)
    .map((node) => node.name)
    .filter(Boolean)
    .join(' > ')
}
