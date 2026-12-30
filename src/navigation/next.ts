// Where practice goes on from here, from what the reader has done so far.

import { followingQuestion, paperById, QUESTIONS, questionsOn } from "../content/papers.ts";
import type { QuestionSummary } from "../content/types.ts";
import { MOCK_PAPERS } from "../practice/mock-papers.ts";
import { countDue, firstDueAt, pickDue, pickNext, type Practice } from "../practice/picker.ts";
import { missesIn } from "../practice/progress.ts";
import { paths } from "../router.ts";
import { attempts, latest } from "../store/attempts.ts";
import { questionHref, topicOf, type Series } from "./addresses.ts";

type PickedSeries = Exclude<Series, "malas">;

/** The reader's practice as it stands now. */
const practiceNow = (): Practice => ({
  questions: QUESTIONS,
  attempts: attempts(),
  now: Date.now(),
  reserved: MOCK_PAPERS,
});

export const dueReviews = () => countDue(practiceNow());

export const firstReviewAt = () => firstDueAt(practiceNow());

/** Where a series goes on from here. */
export function practiceHref(series: PickedSeries, current?: string): string | undefined {
  const pick = series === "repaso" ? pickDue : pickNext;
  const next = pick({ ...practiceNow(), questions: questionsOf(series), current });
  return next && questionHref(next, series, valuesToServe(next, series));
}

/** The questions that a series chooses from. */
function questionsOf(series: PickedSeries): QuestionSummary[] {
  if (series === "otros-valores") return QUESTIONS.filter(({ otherValues }) => otherValues);
  const topic = topicOf(series);
  return topic ? questionsOn(topic) : QUESTIONS;
}

/**
 * The values to ask a question with next, so that nobody answers from memory:
 * the printed ones the first time, and then each of the others in turn.
 */
function valuesToServe({ id, otherValues }: QuestionSummary, series: PickedSeries): number {
  const tries = attempts().filter(({ question }) => question === id).length;
  return series === "otros-valores" ? (tries % otherValues) + 1 : tries % (otherValues + 1);
}

/** The other values that come after these, round and round. */
export const followingValues = (values: number, { otherValues }: QuestionSummary): number =>
  (values % otherValues) + 1;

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
