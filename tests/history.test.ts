import { expect, test } from "vitest";

import { answersByDay, firstAnswers } from "../src/practice/history.ts";

const answer = (question: string, at: Date) => ({ question, right: true, at: at.getTime() });

const lateMonday = answer("2025-1/mc1a", new Date(2026, 11, 28, 23, 59));
const earlyTuesday = answer("2025-1/mc2a", new Date(2026, 11, 29, 0, 1));
const noonTuesday = answer("2025-1/mc3a", new Date(2026, 11, 29, 12));

const tuesday = new Date(2026, 11, 29).getTime();
const monday = new Date(2026, 11, 28).getTime();

test("answers go under the reader's own day, the newest first", () => {
  expect(answersByDay([lateMonday, noonTuesday, earlyTuesday])).toEqual([
    { day: tuesday, answers: [noonTuesday, earlyTuesday] },
    { day: monday, answers: [lateMonday] },
  ]);
});

test("a cut inside a day leaves out the days after it", () => {
  const days = answersByDay([lateMonday, noonTuesday, earlyTuesday]);

  expect(firstAnswers(days, 1)).toEqual([{ day: tuesday, answers: [noonTuesday] }]);
  expect(firstAnswers(days, 2)).toEqual([{ day: tuesday, answers: [noonTuesday, earlyTuesday] }]);
  expect(firstAnswers(days, 3)).toEqual(days);
});
