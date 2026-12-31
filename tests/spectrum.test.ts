import { expect, test } from "vitest";

import type { QuestionSummary } from "../src/content/types.ts";
import { latestAttempts, outcomeOf } from "../src/practice/progress.ts";
import { spectrumLines } from "../src/practice/spectrum.ts";

const question = (id: string, parts?: number): QuestionSummary => ({
  id,
  paper: "p",
  code: id,
  number: 1,
  label: "1",
  area: "mecanica",
  topics: [],
  title: "",
  originalLanguage: "pt",
  sibling: undefined,
  needsPaper: false,
  annulled: undefined,
  flawed: undefined,
  otherValues: 0,
  ...(parts === undefined ? {} : { parts }),
});

test("a written problem has a line for each part, which shows how that part went", () => {
  const lines = spectrumLines(["mecanica"], [question("mc1", 3), question("mc2", 2)]);
  const latest = latestAttempts([
    { question: "mc1", right: false, at: 0, parts: [true, false, true] },
  ]);

  const outcomes = lines.map(({ marks: [mark] }) => outcomeOf(latest, mark!.question, mark!.part));
  expect(outcomes).toEqual(["right", "wrong", "right", "unseen", "unseen"]);
});
