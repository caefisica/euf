import type { QuestionSummary } from "../content/types.ts";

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
