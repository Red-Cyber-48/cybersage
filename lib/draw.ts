import { shuffle } from "./shuffle.ts";

/**
 * Draws some items from a larger list, so an exercise changes each time.
 * What was never shown comes first, then what was shown the longest time ago.
 * "seen" is the list of the numbers already shown, the latest at the end.
 */
export function draw<T>(
  items: readonly T[],
  count: number,
  seen: readonly string[],
  getId: (item: T) => string,
): T[] {
  // Mixed first: items that are equal for the sort then stay in random order.
  return shuffle(items)
    .sort((a, b) => seen.lastIndexOf(getId(a)) - seen.lastIndexOf(getId(b)))
    .slice(0, count);
}

/** The same list with these items moved to the end. */
export function addSeen(seen: readonly string[], ids: readonly string[]): string[] {
  return [...seen.filter((id) => !ids.includes(id)), ...ids];
}
