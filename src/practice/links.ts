import { followingQuestion, paperById, QUESTIONS } from "../content/papers.ts";
import type { QuestionSummary } from "../content/types.ts";
import { paths } from "../router.ts";
import { attempts, latest } from "../store/attempts.ts";
import { MOCK_PAPERS } from "./mocks.ts";
import { countDue, pickNext, type Practice } from "./picker.ts";
import { missesIn } from "./progress.ts";

const SERIES = ["practica", "sin-papel", "malas"] as const;

/**
 * A run of questions: all of them or those that need no paper, in the order the
 * app chooses, or the ones missed in one paper.
 */
export type Series = (typeof SERIES)[number];

type PickedSeries = Exclude<Series, "malas">;

/** The series that an address names in `?serie=`. */
export const seriesNamed = (name: unknown) => SERIES.find((series) => series === name);

export function questionHref(question: QuestionSummary, series?: Series): string {
  const address = String(paths.pruebas(question.paper, question.code));
  return series ? `${address}?serie=${series}` : address;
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

export const dueReviews = () => countDue(practiceNow());

/** Where a series goes on from here. */
export function practiceHref(series: PickedSeries, current?: string): string | undefined {
  const next = pickNext({ ...practiceNow(), current, withoutPaper: series === "sin-papel" });
  return next && questionHref(next, series);
}

/** The next question of the series, or of the paper when there is no series. */
export function nextHref(question: QuestionSummary, series: Series | undefined): string {
  if (series === "malas") return nextMissHref(question);
  if (series) return practiceHref(series, question.id) ?? String(paths());
  const next = followingQuestion(question);
  return next ? questionHref(next) : String(paths.pruebas(question.paper));
}

/** The next question missed in the same paper, or the paper after the last one. */
function nextMissHref({ paper, number }: QuestionSummary): string {
  const next = missesIn(paperById(paper)!.questions.slice(number), latest())[0];
  return next ? questionHref(next, "malas") : String(paths.pruebas(paper));
}
