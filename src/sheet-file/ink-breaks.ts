// Where the working on a sheet can go on to another page: between two lines of
// writing, and never across one.

/** From the top to the foot of something, in sheet units. */
export type Span = { top: number; bottom: number };

/** A page ends before it is this full only when nothing more fits. */
const FULL_ENOUGH = 0.6;

/** Joins what stands side by side, so there is nothing between two bands. */
export function bandsOf(spans: Span[]): Span[] {
  const bands: Span[] = [];
  for (const { top, bottom } of spans.toSorted((one, other) => one.top - other.top)) {
    const last = bands.at(-1);
    if (last && top <= last.bottom) last.bottom = Math.max(last.bottom, bottom);
    else bands.push({ top, bottom });
  }
  return bands;
}

/**
 * How many of the first bands to put in `room`. A formula has small gaps inside,
 * as around the bar of a fraction, so the page ends at the widest gap near its foot.
 */
export function bandsThatFit(bands: Span[], room: number): number {
  const start = bands[0]?.top ?? 0;
  const over = bands.findIndex(({ bottom }) => bottom - start > room);
  if (over < 0) return bands.length;

  const counts = Array.from({ length: over }, (_, index) => index + 1);
  const full = counts.filter((count) => bands[count - 1]!.bottom - start >= room * FULL_ENOUGH);
  const gapAfter = (count: number) => bands[count]!.top - bands[count - 1]!.bottom;

  let best = 0;
  for (const count of full.length ? full : counts)
    if (!best || gapAfter(count) >= gapAfter(best)) best = count;
  return best;
}
