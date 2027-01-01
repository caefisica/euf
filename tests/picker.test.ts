import { expect, test } from "vitest";

import type { AreaId, QuestionSummary } from "../src/content/types.ts";
import { countDue, firstDueAt, pickDue, pickNext, type Practice } from "../src/practice/picker.ts";

const HOUR = 60 * 60 * 1000;
const DAY = 24;
const NOW = Date.UTC(2027, 0, 10, 12);

type Given = { topic?: string; paper?: string; flawed?: true };

const question = (code: string, area: AreaId, given: Given = {}): QuestionSummary => {
  const { topic, paper = "p", flawed } = given;
  const twin = code.slice(0, -1) + (code.endsWith("a") ? "b" : "a");
  return {
    id: `${paper}/${code}`,
    paper,
    code,
    number: 1,
    label: "1",
    area,
    topics: topic ? [topic] : [],
    title: code,
    originalLanguage: "pt",
    sibling: `${paper}/${twin}`,
    needsPaper: false,
    annulled: undefined,
    flawed,
    otherValues: 0,
  };
};

const pair = (idea: string, area: AreaId, given?: Given) => [
  question(`${idea}a`, area, given),
  question(`${idea}b`, area, given),
];

const QUESTIONS = [
  ...pair("mc1", "mecanica"),
  ...pair("mc2", "mecanica"),
  ...pair("em1", "electromagnetismo"),
];

const PRACTICE: Practice = {
  questions: QUESTIONS,
  attempts: [],
  now: NOW,
  reserved: new Set(),
};

const pick = (given: Partial<Practice>) => pickNext({ ...PRACTICE, ...given })?.id;

const attempt = (code: string, right: boolean, hoursAgo: number, hints = 0) => ({
  question: `p/${code}`,
  right,
  at: NOW - hoursAgo * HOUR,
  hints,
});

test.each([
  ["a miss", attempt("mc1a", false, 0), 1],
  ["a right answer with hints", attempt("mc1a", true, 0, 1), 3],
  ["a right answer alone", attempt("mc1a", true, 0), 21],
])("%s brings back the other version after its wait", (_, answered, days) => {
  const after = (time: number) => pick({ attempts: [answered], now: NOW + time * HOUR });
  expect(after((days - 0.5) * DAY)).toBe("p/em1a");
  expect(after(days * DAY)).toBe("p/mc1b");
});

test("the due count takes a pair once, by its last try", () => {
  const missed = [attempt("mc1a", false, 60), attempt("mc1b", false, 50)];
  expect(countDue({ ...PRACTICE, attempts: missed })).toBe(1);
  expect(countDue({ ...PRACTICE, attempts: [...missed, attempt("mc1a", true, 1)] })).toBe(0);
});

test("trying a question again the same day does not put off the review of a miss", () => {
  const missed = attempt("mc1a", false, 2);
  const attempts = [missed, attempt("mc1a", true, 1)];
  expect(countDue({ ...PRACTICE, attempts, now: NOW + 0.9 * DAY * HOUR })).toBe(1);
});

test("a review session goes through what is due, and says when to come back", () => {
  const due = (attempts: Practice["attempts"]) => pickDue({ ...PRACTICE, attempts })?.id;
  const helped = attempt("em1a", true, 10, 1);
  const misses = [attempt("mc1a", false, 60), attempt("mc2a", false, 50), helped];
  expect(due(misses)).toBe("p/mc1b");

  const reviewed = [...misses, attempt("mc1b", true, 0)];
  expect(due(reviewed)).toBe("p/mc2b");

  const finished = [...reviewed, attempt("mc2b", true, 0)];
  expect(due(finished)).toBeUndefined();
  expect(firstDueAt({ ...PRACTICE, attempts: finished })).toBe(helped.at + (3 * DAY - 4) * HOUR);
  expect(firstDueAt(PRACTICE)).toBeUndefined();
});

test("reviews and new questions take turns while there are both", () => {
  const questions = [...QUESTIONS, ...pair("te1", "termica")];
  const misses = [attempt("mc1a", false, 50), attempt("mc2a", false, 49)];
  expect(pick({ questions, attempts: misses })).toBe("p/mc1b");

  const reviewed = [...misses, attempt("mc1b", false, 1)];
  expect(pick({ questions, attempts: reviewed })).toBe("p/em1a");

  const alternated = [...reviewed, attempt("em1a", true, 0)];
  expect(pick({ questions, attempts: alternated })).toBe("p/mc2b");
});

test("the areas take turns, and one with misses comes back sooner", () => {
  const missed = attempt("mc1a", false, 2);
  expect(pick({ attempts: [missed], current: "p/mc1a" })).toBe("p/em1a");

  const questions = [...QUESTIONS, ...pair("em2", "electromagnetismo")];
  const known = attempt("em1a", true, 1);
  expect(pick({ questions, attempts: [missed, known] })).toBe("p/mc2a");
});

test("within an area, new questions favour the topic that goes worst", () => {
  const questions = [
    ...pair("mc1", "mecanica", { topic: "newton" }),
    ...pair("mc2", "mecanica", { topic: "lagrange" }),
    ...pair("mc3", "mecanica", { topic: "newton" }),
    ...pair("mc4", "mecanica", { topic: "lagrange" }),
  ];
  const attempts = [attempt("mc1a", true, 2), attempt("mc2a", false, 1)];
  expect(pick({ questions, attempts })).toBe("p/mc4a");
});

test("a reserved paper brings nothing new, only what was answered in it", () => {
  const mock = pair("fm1", "moderna", { paper: "mock" });
  const given = { questions: [...mock, ...QUESTIONS], reserved: new Set(["mock"]) };
  expect(pick(given)).toBe("p/mc1a");

  const missed = { ...attempt("", false, DAY), question: "mock/fm1a" };
  expect(pick({ ...given, attempts: [missed] })).toBe("mock/fm1b");
});

test("a flawed question is never served nor due, even after a miss", () => {
  const questions = [question("mc1a", "mecanica", { flawed: true }), question("mc1b", "mecanica")];
  expect(pick({ questions })).toBe("p/mc1b");

  const attempts = [attempt("mc1a", false, 2 * DAY)];
  expect(countDue({ ...PRACTICE, questions, attempts })).toBe(1);
  expect(countDue({ ...PRACTICE, questions: questions.slice(0, 1), attempts })).toBe(0);
});

test("once every pair is seen and none is due, the one left alone longest comes back", () => {
  const attempts = [
    attempt("em1a", true, 90),
    attempt("mc1a", true, 60),
    attempt("mc2a", true, 30),
  ];
  expect(pick({ attempts })).toBe("p/em1b");
});

test("the question on screen never follows itself", () => {
  const questions = QUESTIONS.slice(0, 1);
  expect(pick({ questions, current: "p/mc1a" })).toBeUndefined();
});
