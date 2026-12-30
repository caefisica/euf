import { expect, test } from "vitest";

import { TOPICS } from "../src/content/areas.ts";
import type { QuestionSummary } from "../src/content/types.ts";
import { latestAttempts, weakestTopics } from "../src/practice/progress.ts";

const [first, second, third, fourth, fifth] = TOPICS;

const questionsOn = (
  topic: string,
  outcomes: string,
  extra: Partial<QuestionSummary> = {},
): { question: QuestionSummary; right: boolean }[] =>
  [...outcomes].map((outcome, index) => ({
    right: outcome === "+",
    question: {
      id: `${topic}/${index}${extra.flawed ? "f" : ""}`,
      paper: "p",
      code: "mc1a",
      number: 1,
      label: "1",
      area: "mecanica",
      topics: [topic],
      title: "",
      originalLanguage: "pt",
      sibling: undefined,
      needsPaper: false,
      annulled: undefined,
      flawed: undefined,
      otherValues: 0,
      ...extra,
    },
  }));

test("the weakest topics need three answers and mostly misses, and come worst first", () => {
  const answered = [
    ...questionsOn(first!.id, "++-"),
    ...questionsOn(second!.id, "+--"),
    ...questionsOn(third!.id, "--"),
    ...questionsOn(fourth!.id, "----"),
    ...questionsOn(fifth!.id, "--"),
    ...questionsOn(fifth!.id, "-", { flawed: true }),
  ];
  const latest = latestAttempts(
    answered.map(({ question, right }) => ({ question: question.id, right, at: 1 })),
  );

  const weakest = weakestTopics(
    TOPICS,
    answered.map(({ question }) => question),
    latest,
  );

  expect(weakest).toEqual([
    { topic: fourth, right: 0, answered: 4 },
    { topic: second, right: 1, answered: 3 },
  ]);
});
