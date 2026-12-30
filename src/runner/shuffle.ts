/**
 * Creates a seeded pseudo-random generator (mulberry32), so a shuffle can be replayed from its seed.
 * @param seed Integer seed used to initialize the generator state.
 * @returns A function that yields deterministic values in the range [0, 1).
 */
export function createRandom(seed: number): () => number {
  let state = seed >>> 0;

  return () => {
    state = (state + 0x6d2b79f5) >>> 0;

    let t = state;

    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);

    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Fisher-Yates shuffle in place. The same random sequence and input length always give the same order.
 * @param items Mutable array to reorder.
 * @param random Source of values in the range [0, 1).
 * @returns The same array after it has been shuffled.
 */
export function shuffleInPlace<T>(items: T[], random: () => number): T[] {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));

    [items[i], items[j]] = [items[j], items[i]];
  }

  return items;
}
