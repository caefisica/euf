// What was written on a sheet, as blocks that each fit the width of a page. A
// sheet has no edges, so its writer goes to the right as often as down.

export type Box = { left: number; top: number; right: number; bottom: number };

/** Two pieces of writing this far apart, in letters, stand side by side. */
const GUTTER = 2;
/** Less than this between two lines, in letters, can be the bar of a fraction. */
const LEADING = 0.6;

/** The strokes below this place, from short to tall, are mostly dots, bars and small signs. */
const LETTER_RANK = 0.75;

/** How tall this hand writes. A few long lines of a drawing do not change it. */
export function letterHeight(strokes: Box[]): number {
  const heights = strokes
    .map(({ top, bottom }) => bottom - top)
    .toSorted((one, other) => one - other);
  return heights[Math.floor((heights.length - 1) * LETTER_RANK)] ?? 0;
}

/**
 * Cuts what is wider than `widest` at its emptiest places. What stood at the
 * right goes under what stood at the left. Writing with no such place stays whole.
 */
export function blocksOf<Item extends Box>(
  items: Item[],
  letter: number,
  widest: number,
): Item[][] {
  if (widthOf(items) <= widest) return [items];

  const halves =
    cutAt(items, "left", "right", letter * GUTTER) ??
    cutAt(items, "top", "bottom", letter * LEADING);
  return halves ? halves.flatMap((half) => blocksOf(half, letter, widest)) : [items];
}

export const widthOf = (items: Box[]): number =>
  Math.max(...items.map(({ right }) => right)) - Math.min(...items.map(({ left }) => left));

/** Two halves with the widest gap between them, if one is at least `least` wide. */
export function cutAt<Item extends Box>(
  items: Item[],
  start: "left" | "top",
  end: "right" | "bottom",
  least: number,
): [Item[], Item[]] | undefined {
  const sorted = items.toSorted((one, other) => one[start] - other[start]);
  let reached = -Infinity;
  let widestGap = least;
  let place = 0;
  for (const [index, item] of sorted.entries()) {
    const gap = item[start] - reached;
    if (index && gap >= widestGap) {
      widestGap = gap;
      place = index;
    }
    reached = Math.max(reached, item[end]);
  }
  return place ? [sorted.slice(0, place), sorted.slice(place)] : undefined;
}
