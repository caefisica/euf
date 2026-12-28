import type { AreaId, QuestionSummary } from "../content/types.ts";
import { seededRandom } from "./random.ts";

/** The width that the lines are laid out on. */
export const SPAN = 1000;

/** A lone question gets a line too, not a slab. */
const WIDEST = 36;

/** More lines than this blur into grey, so each one takes several questions. */
const MOST_LINES = 48;

export type Line = { questions: string[]; x: number; width: number };

/** A line in a row of areas, as fractions of the row's width. */
export type PlacedLine = { questions: string[]; from: number; width: number };

/** The lines of several areas side by side, each area with an equal stretch. */
export function placeLines(areas: AreaId[], questions: QuestionSummary[]): PlacedLine[] {
  return areas.flatMap((area, place) =>
    spectrumLines(questions.filter((question) => question.area === area)).map((line) => ({
      questions: line.questions,
      from: (place + line.x / SPAN) / areas.length,
      width: line.width / SPAN / areas.length,
    })),
  );
}

/** The line closest to a point of the row, given as a fraction of its width. */
export function nearestLine(lines: PlacedLine[], at: number): PlacedLine | undefined {
  const distance = ({ from, width }: PlacedLine) => Math.max(from - at, at - from - width, 0);
  return lines.reduce<PlacedLine | undefined>(
    (nearest, line) => (nearest && distance(nearest) <= distance(line) ? nearest : line),
    undefined,
  );
}

/**
 * A dark line for each question, uneven in place and width like those of a
 * star. A question keeps its line for as long as the list stays the same.
 */
export function spectrumLines(questions: QuestionSummary[]): Line[] {
  const ids = questions
    .map(({ id }) => ({ id, rank: seededRandom(id)() }))
    .toSorted((a, b) => a.rank - b.rank)
    .map(({ id }) => id);
  const count = Math.min(ids.length, MOST_LINES);
  const slot = SPAN / count;

  return Array.from({ length: count }, (_, place) => {
    const from = Math.floor((place * ids.length) / count);
    const to = Math.floor(((place + 1) * ids.length) / count);
    const members = ids.slice(from, to);

    const random = seededRandom(`${members[0]} line`);
    const weight = random();
    const width = Math.min(slot * (0.1 + 0.45 * weight ** 2), WIDEST * (0.4 + 0.6 * weight));
    return { questions: members, x: slot * place + random() * (slot - width), width };
  });
}
