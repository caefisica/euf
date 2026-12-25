import { followingQuestion, QUESTIONS } from "../content/papers.ts";
import type { QuestionSummary } from "../content/types.ts";
import { paths } from "../router.ts";
import { attempts } from "../store/attempts.ts";
import { withoutPaper } from "../store/preferences.ts";
import { pickNext } from "./picker.ts";

export const questionHref = (question: QuestionSummary) =>
  String(paths.pruebas(question.paper, question.code));

/** Marks a question that the app chose, so the next one is chosen too. */
export const SERIES = "?serie=practica";

/** Where the practice goes on from here. */
export function practiceHref(current?: string): string | undefined {
  const next = pickNext({
    questions: QUESTIONS,
    attempts: attempts(),
    now: Date.now(),
    current,
    withoutPaper: withoutPaper(),
  });
  return next && `${questionHref(next)}${SERIES}`;
}

export function nextHref(question: QuestionSummary, inSeries: boolean): string {
  if (inSeries) return practiceHref(question.id) ?? String(paths());
  const next = followingQuestion(question);
  return next ? questionHref(next) : String(paths.pruebas(question.paper));
}
