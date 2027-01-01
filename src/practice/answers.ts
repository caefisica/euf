import type { QuestionSummary } from "../content/types.ts";
import type { Attempt } from "./progress.ts";

/** The number of the official answer, whatever its place on the page. */
export const OFFICIAL = 0;

export const LETTERS = ["A", "B", "C", "D", "E"];

/** `order` holds the number of the option at each place. */
export const officialLetter = (order: number[]) => LETTERS[order.indexOf(OFFICIAL)]!;

/** How an answer went. `flawed` is for a question whose official answer is wrong. */
export type Judgement = "right" | "wrong" | "blank" | "annulled" | "flawed";

export function judge(question: QuestionSummary, chosen: number | undefined): Judgement {
  if (question.flawed) return "flawed";
  if (chosen === undefined) return "blank";
  return chosen === OFFICIAL ? "right" : "wrong";
}

/** How a saved answer went. An old one may not say which option it chose. */
export function judgeAttempt(question: QuestionSummary, { option, right }: Attempt): Judgement {
  if (option !== undefined) return judge(question, option ?? undefined);
  if (question.flawed) return "flawed";
  return right ? "right" : "wrong";
}

/** The option that a saved answer chose, if it chose one and that is known. */
export function optionIn({ option, right }: Attempt): number | undefined {
  if (option === undefined) return right ? OFFICIAL : undefined;
  return option ?? undefined;
}
