import type { AreaId, QuestionSummary } from "../content/types.ts";
import { seededRandom } from "./random.ts";

/** An area with more questions than this shares its lines among them, unless told otherwise. */
const MOST_LINES = 24;

/** What a line shows: a question, or one part of a written problem. */
export type Mark = { question: string; part?: number };

/** A line of the spectrum. All of them are evenly apart. */
export type Line = {
  marks: Mark[];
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
    return shareOut(own.flatMap(marksOf), most).map((marks, index, all) => ({
      marks,
      area,
      place: (index + 0.5) / all.length,
    }));
  });
}

/** The line at a point of the row, given as a fraction of its width. */
export const lineAt = (count: number, at: number): number =>
  Math.max(0, Math.min(count - 1, Math.floor(at * count)));

/** A written paper has two problems for each area, too few to look like light. */
const marksOf = ({ id, parts }: QuestionSummary): Mark[] =>
  parts === undefined
    ? [{ question: id }]
    : Array.from({ length: parts }, (_, part) => ({ question: id, part }));

/**
 * The marks of each line. Those that share a line are drawn at random, so a
 * paper just finished shows along the whole area. The draw never changes.
 */
function shareOut(marks: Mark[], most: number): Mark[][] {
  if (marks.length <= most) return marks.map((mark) => [mark]);

  const drawn = marks
    .map((mark) => ({ mark, rank: seededRandom(seedOf(mark))() }))
    .toSorted((one, other) => one.rank - other.rank)
    .map(({ mark }) => mark);
  return Array.from({ length: most }, (_, line) =>
    drawn.filter((_mark, index) => index % most === line),
  );
}

const seedOf = ({ question, part }: Mark) =>
  part === undefined ? question : `${question}#${part}`;
