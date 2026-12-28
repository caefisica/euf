import { followingQuestion, QUESTIONS } from "../content/papers.ts";
import type { QuestionSummary } from "../content/types.ts";
import { paths } from "../router.ts";
import { attempts } from "../store/attempts.ts";
import { MOCK_PAPERS } from "./mocks.ts";
import { pickNext } from "./picker.ts";

const SERIES = ["practica", "sin-papel"] as const;

/** A run of questions that the app chooses, all of them or those that need no paper. */
export type Series = (typeof SERIES)[number];

/** The series that an address names in `?serie=`. */
export const seriesNamed = (name: unknown) => SERIES.find((series) => series === name);

export const questionHref = (question: QuestionSummary) =>
  String(paths.pruebas(question.paper, question.code));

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

/** Where a series goes on from here. */
export function practiceHref(series: Series, current?: string): string | undefined {
  const next = pickNext({
    questions: QUESTIONS,
    attempts: attempts(),
    now: Date.now(),
    current,
    withoutPaper: series === "sin-papel",
    reserved: MOCK_PAPERS,
  });
  return next && `${questionHref(next)}?serie=${series}`;
}

/** The next question of the series, or of the paper when there is no series. */
export function nextHref(question: QuestionSummary, series: Series | undefined): string {
  if (series) return practiceHref(series, question.id) ?? String(paths());
  const next = followingQuestion(question);
  return next ? questionHref(next) : String(paths.pruebas(question.paper));
}
