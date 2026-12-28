import type { QuestionSummary } from "../content/types.ts";

export type Attempt = {
  question: string;
  right: boolean;
  /** Milliseconds since the epoch. */
  at: number;
  /** Hints read before the answer. The first attempts saved lack this and `seconds`. */
  hints?: number;
  /** Time with the question on screen. */
  seconds?: number;
};

export type Outcome = "unseen" | "right" | "wrong";

export type Tally = Record<Outcome, number>;

/** The latest attempt at each question. `attempts` runs from old to new. */
export const latestAttempts = (attempts: readonly Attempt[]): Map<string, Attempt> =>
  new Map(attempts.map((attempt) => [attempt.question, attempt]));

export function outcomeOf(latest: Map<string, Attempt>, question: string): Outcome {
  const attempt = latest.get(question);
  if (!attempt) return "unseen";
  return attempt.right ? "right" : "wrong";
}

/** Where to go on: the first question still unseen, or else the first one missed. */
export function questionToResume(questions: QuestionSummary[], latest: Map<string, Attempt>) {
  const first = (outcome: Outcome) =>
    questions.find((question) => outcomeOf(latest, question.id) === outcome);
  return first("unseen") ?? first("wrong");
}

export function tally(questions: QuestionSummary[], latest: Map<string, Attempt>): Tally {
  const counts: Tally = { unseen: 0, right: 0, wrong: 0 };
  for (const question of questions) counts[outcomeOf(latest, question.id)] += 1;
  return counts;
}
