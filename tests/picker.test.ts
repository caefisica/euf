import { expect, test } from "vitest";

import type { AreaId, QuestionSummary } from "../src/content/types.ts";
import { pickNext, type Practice } from "../src/practice/picker.ts";

const HOUR = 60 * 60 * 1000;
const NOW = Date.UTC(2027, 0, 10, 12);

const question = (code: string, area: AreaId, needsPaper = false): QuestionSummary => {
  const twin = code.slice(0, -1) + (code.endsWith("a") ? "b" : "a");
  return {
    id: `p/${code}`,
    paper: "p",
    code,
    number: 1,
    area,
    topics: [],
    title: code,
    sibling: `p/${twin}`,
    needsPaper,
  };
};

const QUESTIONS = [
  question("mc1a", "mecanica"),
  question("mc1b", "mecanica"),
  question("mc2a", "mecanica", true),
  question("mc2b", "mecanica", true),
  question("em1a", "electromagnetismo"),
  question("em1b", "electromagnetismo"),
];

const pick = (given: Partial<Practice>) =>
  pickNext({ questions: QUESTIONS, attempts: [], now: NOW, withoutPaper: false, ...given })?.code;

const attempt = (code: string, right: boolean, hoursAgo: number) => ({
  question: `p/${code}`,
  right,
  at: NOW - hoursAgo * HOUR,
});

test("a miss brings back its other version once a day has passed", () => {
  const missed = attempt("mc1a", false, 24);
  expect(pick({ attempts: [missed] })).toBe("mc1b");
});

test("the areas take turns, and one with misses comes back sooner", () => {
  const missed = attempt("mc1a", false, 2);
  expect(pick({ attempts: [missed], current: "p/mc1a" })).toBe("em1a");

  const known = attempt("em1a", true, 1);
  expect(pick({ attempts: [missed, known], current: "p/em1a" })).toBe("mc2a");
});

test("without paper, only questions that need none come up", () => {
  const attempts = [attempt("mc1a", true, 2)];
  expect(pick({ attempts, withoutPaper: true })).toBe("em1a");
});

test("once every pair is seen, the one left alone longest comes back", () => {
  const attempts = [
    attempt("em1a", true, 90),
    attempt("mc1a", true, 60),
    attempt("mc2a", true, 30),
  ];
  expect(pick({ attempts })).toBe("em1b");
});

test("the question on screen never follows itself", () => {
  const questions = QUESTIONS.slice(0, 1);
  expect(pick({ questions, current: "p/mc1a" })).toBeUndefined();
});
