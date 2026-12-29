import { followingQuestion, paperById, QUESTIONS } from "../content/papers.ts";
import type { QuestionSummary } from "../content/types.ts";
import { paths } from "../router.ts";
import { attempts, latest } from "../store/attempts.ts";
import { MOCK_PAPERS } from "./mocks.ts";
import { countDue, firstDueAt, pickDue, pickNext, type Practice } from "./picker.ts";
import { missesIn } from "./progress.ts";

const SERIES = ["practica", "repaso", "sin-papel", "otros-valores", "malas"] as const;

/**
 * A run of questions: all of them, the reviews that are due, those that need no
 * paper or those that have other values, in the order the app chooses, or the
 * ones missed in one paper. Only the reviews and the misses come to an end.
 */
export type Series = (typeof SERIES)[number];

type PickedSeries = Exclude<Series, "malas">;

/** The series that an address names in `?serie=`. */
export const seriesNamed = (name: unknown) => SERIES.find((series) => series === name);

/** A question as printed, or with one of its other values, from 1. */
export function questionHref(question: QuestionSummary, series?: Series, values = 0): string {
  const search = new URLSearchParams();
  if (series) search.set("serie", series);
  if (values) search.set("valores", String(values));

  const address = String(paths.pruebas(question.paper, question.code));
  return search.size ? `${address}?${search}` : address;
}

/** The values that an address names in `?valores=`, or 0 for the printed ones. */
export function valuesNamed(name: unknown, { otherValues }: QuestionSummary): number {
  const values = Number(name);
  return Number.isInteger(values) && values > 0 && values <= otherValues ? values : 0;
}

/** The other values that come after these, round and round. */
export const followingValues = (values: number, { otherValues }: QuestionSummary): number =>
  (values % otherValues) + 1;

/**
 * The values to ask a question with next, so that nobody answers from memory:
 * the printed ones the first time, and then each of the others in turn.
 */
function valuesToServe({ id, otherValues }: QuestionSummary, series: PickedSeries): number {
  const tries = attempts().filter(({ question }) => question === id).length;
  return series === "otros-valores" ? (tries % otherValues) + 1 : tries % (otherValues + 1);
}

/** The way through a mock exam: every question in order, or only those left for later. */
export type Round = "all" | "pending";

/** The round that an address names in `?ronda=`. */
export const roundNamed = (name: unknown): Round => (name === "pendientes" ? "pending" : "all");

/** A question of the mock by its place in it, from 1, or its index without one. */
export function mockHref(paper: string, number?: number, round: Round = "all"): string {
  const index = String(paths.simulacros(paper));
  if (!number) return index;
  return `${index}?pregunta=${number}${round === "pending" ? "&ronda=pendientes" : ""}`;
}

/** The reader's practice as it stands now. */
const practiceNow = (): Practice => ({
  questions: QUESTIONS,
  attempts: attempts(),
  now: Date.now(),
  withoutPaper: false,
  reserved: MOCK_PAPERS,
});

const WITH_OTHER_VALUES = QUESTIONS.filter(({ otherValues }) => otherValues);

export const dueReviews = () => countDue(practiceNow());

export const firstReviewAt = () => firstDueAt(practiceNow());

/** Where a series goes on from here. */
export function practiceHref(series: PickedSeries, current?: string): string | undefined {
  const pick = series === "repaso" ? pickDue : pickNext;
  const next = pick({
    ...practiceNow(),
    ...(series === "otros-valores" && { questions: WITH_OTHER_VALUES }),
    current,
    withoutPaper: series === "sin-papel",
  });
  return next && questionHref(next, series, valuesToServe(next, series));
}

/** The next question of the series, or of the paper when there is no series. */
export function nextHref(question: QuestionSummary, series: Series | undefined): string {
  if (series === "malas") return nextMissHref(question);
  if (series) {
    const end = series === "repaso" ? paths.repaso() : paths();
    return practiceHref(series, question.id) ?? String(end);
  }
  const next = followingQuestion(question);
  return next ? questionHref(next) : String(paths.pruebas(question.paper));
}

/** The next question missed in the same paper, or the paper after the last one. */
function nextMissHref({ paper, number }: QuestionSummary): string {
  const next = missesIn(paperById(paper)!.questions.slice(number), latest())[0];
  return next ? questionHref(next, "malas") : String(paths.pruebas(paper));
}
