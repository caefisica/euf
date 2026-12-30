import type { AreaId, QuestionSummary } from "../content/types.ts";
import { seededRandom } from "./random.ts";

/** An area with more questions than this shares its lines among them, unless told otherwise. */
const MOST_LINES = 24;

/** A line of the spectrum. All of them are evenly apart. */
export type Line = {
  questions: string[];
  area: AreaId;
  /** Where it stands in its area, from 0 to 1, which gives its colour. */
  place: number;
};

/**
 * The lines of several areas side by side, in the order of their questions.
 * `most` is how many lines an area can have.
 */
export function spectrumLines(
  areas: AreaId[],
  questions: QuestionSummary[],
  most = MOST_LINES,
): Line[] {
  return areas.flatMap((area) => {
    const own = questions.filter((question) => question.area === area);
    return shareOut(own, most).map((ids, index, all) => ({
      questions: ids,
      area,
      place: (index + 0.5) / all.length,
    }));
  });
}

/** The line at a point of the row, given as a fraction of its width. */
export const lineAt = (count: number, at: number): number =>
  Math.max(0, Math.min(count - 1, Math.floor(at * count)));

/**
 * The questions of each line. Those that share a line are drawn at random, so
 * a paper just finished shows along the whole area. The draw never changes.
 */
function shareOut(questions: QuestionSummary[], most: number): string[][] {
  const ids = questions.map((question) => question.id);
  if (ids.length <= most) return ids.map((id) => [id]);

  const drawn = ids
    .map((id) => ({ id, rank: seededRandom(id)() }))
    .toSorted((one, other) => one.rank - other.rank)
    .map(({ id }) => id);
  return Array.from({ length: most }, (_, line) =>
    drawn.filter((_id, index) => index % most === line),
  );
}
