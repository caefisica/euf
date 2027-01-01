// What a visit to a question starts from: an answer given before, or a new try.

import { useLocation, useNavigate } from "@solidjs/router";
import { untrack } from "solid-js";

import type { QuestionSummary } from "../content/types.ts";
import { questionHref, type Series } from "../navigation/addresses.ts";
import type { Attempt } from "../practice/progress.ts";
import { attempts } from "../store/attempts.ts";

/** What the browser's history keeps with the address of a question. */
type VisitState = {
  /** When the reader asked to try again. */
  retriedAt?: number;
  /** The time of the answer given on this visit, for a reload or a way back to find it. */
  answeredAt?: number;
};

type Asked = {
  question: QuestionSummary;
  /** Which of its other values it is asked with, or 0 for the printed ones. */
  values: number;
  series: Series | undefined;
};

const stateOf = (state: unknown): VisitState => (state as VisitState | null) ?? {};

/** Changes each time that the reader tries the question on screen again. */
export function useRetriedAt(): () => number | undefined {
  const location = useLocation();
  return () => stateOf(location.state).retriedAt;
}

/**
 * The answer that a question opens with. A series asks it anew, as does trying
 * again, until it is answered on this visit.
 */
export function useEarlierAnswer({ question, values, series }: Asked): Attempt | undefined {
  const location = useLocation();
  return untrack(() => {
    const { retriedAt, answeredAt } = stateOf(location.state);
    const answers = attempts().filter(
      (attempt) => attempt.question === question.id && (attempt.values ?? 0) === values,
    );

    if (answeredAt !== undefined) return answers.find(({ at }) => at === answeredAt);
    return series || retriedAt !== undefined ? undefined : answers.at(-1);
  });
}

/** Keeps the answer with this place in the history. */
export const markAnswered = ({ at }: Attempt) =>
  window.history.replaceState({ ...window.history.state, answeredAt: at }, "");

/** Asks a question again, in the place of the visit on screen. */
export function useRetry(): (asked: Asked) => void {
  const navigate = useNavigate();
  return ({ question, values, series }) =>
    navigate(questionHref(question, series, values), {
      replace: true,
      state: { retriedAt: Date.now() } satisfies VisitState,
    });
}

/** How many times the question was answered before, which decides the order of its options. */
export const triesBefore = (question: string, answer: Attempt | undefined): number =>
  untrack(attempts).filter(
    (attempt) => attempt.question === question && (!answer || attempt.at < answer.at),
  ).length;
