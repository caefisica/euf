// Sits a mock exam on the built site: `bun run build` comes first.
import { readdirSync } from "node:fs";

import { chromium, type Browser, type Page } from "playwright";
import { preview, type PreviewServer } from "vite";
import { afterAll, beforeAll, expect, test } from "vitest";

import type { MockRun } from "../src/practice/mock.ts";
import { savedAnswers, savedRecords } from "./device-log.ts";

const HOUR = 60 * 60 * 1000;
const PAPER = "2026-1";
const ANNULLED = "2026-1/te1a";

let server: PreviewServer;
let browser: Browser;

beforeAll(async () => {
  server = await preview({ preview: { port: 0 }, logLevel: "silent" });
  browser = await chromium.launch();
});

afterAll(async () => {
  await browser.close();
  await server.close();
});

/** Opens the mock, with a run already under way if one is given. */
async function openMock(run?: MockRun): Promise<Page> {
  const page = await browser.newPage({ baseURL: server.resolvedUrls!.local[0]! });
  page.setDefaultTimeout(4000);
  if (run) {
    await page.goto("/");
    await page.evaluate(
      (runs) => localStorage.setItem("euf:mocks", runs),
      JSON.stringify({ [PAPER]: run }),
    );
  }
  await page.goto(`/simulacros/${PAPER}`);
  return page;
}

const heading = (page: Page, number: number) =>
  page.getByRole("heading", { name: `Pregunta ${number}`, exact: true });

const optionsOf = (page: Page) => page.getByRole("group", { name: "Opciones" }).locator("label");

const handIn = async (page: Page) => {
  await page.getByRole("button", { name: "Entregar" }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Entregar" }).click();
};

test("an answer and the order of the options are still there after a reload", async () => {
  const page = await openMock();
  await page.getByRole("button", { name: "Empezar" }).click();
  await heading(page, 1).waitFor({ state: "attached" });
  await optionsOf(page).nth(2).click();
  const options = await optionsOf(page).allInnerTexts();

  await page.reload();
  await heading(page, 1).waitFor({ state: "attached" });

  expect(await optionsOf(page).allInnerTexts()).toEqual(options);
  expect(await optionsOf(page).nth(2).getByRole("radio").isChecked()).toBe(true);
  expect(await page.getByRole("button", { name: "Pista" }).count()).toBe(0);
});

test("the mark counts annulled questions, and practice learns every answer", async () => {
  const page = await openMock({
    startedAt: Date.now() - HOUR,
    answers: { "2026-1/mc1a": 0, "2026-1/mc2a": 3 },
    seconds: { "2026-1/mc1a": 120 },
  });
  await handIn(page);
  await page.getByRole("heading", { name: /^2 de 40/ }).waitFor();

  const attempts = await savedAnswers(page);
  expect(attempts).toHaveLength(40);
  expect(attempts.filter(({ right }) => right).map(({ question }) => question)).toEqual([
    "2026-1/mc1a",
  ]);
  expect(attempts.find(({ question }) => question === "2026-1/mc1a")?.seconds).toBe(120);
  expect(attempts.find(({ question }) => question === ANNULLED)?.right).toBe(false);
});

test("a finished mock leads through its misses, and then to the paper", async () => {
  const missed = new Set(["2026-1/mc2a", "2026-1/fe4a"]);
  const answers = readdirSync(`content/pruebas/${PAPER}`)
    .filter((file) => file.endsWith("a.md"))
    .map((file) => `${PAPER}/${file.replace(".md", "")}`)
    .map((id) => [id, missed.has(id) ? 1 : 0]);
  const page = await openMock({
    startedAt: Date.now() - HOUR,
    answers: Object.fromEntries(answers),
    seconds: {},
  });
  await handIn(page);
  await page.getByText("Tu nota sería 9,5 sobre 10").waitFor();

  await page.getByRole("link", { name: "Repasar las malas" }).click();
  await page.waitForURL("**/2026-1/mc2a?serie=malas");
  await page.getByRole("button", { name: "No sé" }).click();
  await page.getByRole("link", { name: "Siguiente" }).click();
  await page.waitForURL("**/2026-1/fe4a?serie=malas");
  await page.getByRole("button", { name: "No sé" }).click();
  await page.getByRole("link", { name: "Siguiente" }).click();
  await page.waitForURL("**/pruebas/2026-1");
  await expect.poll(() => page.title()).toBe("Prueba 2026-1: EUF");
});

test("a run left open is handed in at its four hours, once", async () => {
  const startedAt = Date.now() - 10 * HOUR;
  const page = await openMock({ startedAt, answers: { "2026-1/mc1a": 0 }, seconds: {} });
  await page.getByText("Terminaste en 4 h 00 min").waitFor();

  await page.reload();
  await page.getByText("Terminaste en 4 h 00 min").waitFor();

  const attempts = await savedAnswers(page);
  expect(attempts).toHaveLength(40);
  expect(attempts[0]?.at).toBe(startedAt + 4 * HOUR);
  expect(await page.evaluate(() => localStorage.getItem("euf:mocks"))).toBe("{}");
});

test("the time runs out on a question, and its seconds up to then count", async () => {
  const page = await openMock({
    startedAt: Date.now() - 4 * HOUR + 4000,
    answers: {},
    seconds: { "2026-1/mc1a": 100 },
  });
  await page.goto(`/simulacros/${PAPER}?pregunta=1`);
  await page.getByRole("heading", { name: "Solución" }).waitFor({ timeout: 8000 });

  const seconds = (await savedAnswers(page)).find(({ question }) =>
    question.endsWith("/mc1a"),
  )!.seconds!;
  expect(seconds).toBeGreaterThan(100);
  expect(seconds).toBeLessThanOrEqual(104);
});

test("a repeated mock keeps the earlier result, which opens with its own answers", async () => {
  const page = await openMock({
    startedAt: Date.now() - HOUR,
    answers: { "2026-1/mc1a": 0 },
    seconds: {},
  });
  await handIn(page);
  await page.getByRole("heading", { name: /^2 de 40/ }).waitFor();

  await page.getByRole("button", { name: "Repetir" }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Empezar" }).click();
  await heading(page, 1).waitFor({ state: "attached" });
  expect(await optionsOf(page).getByRole("radio", { checked: true }).count()).toBe(0);
  await page.getByRole("link", { name: "1 de 40", exact: true }).click();
  await handIn(page);
  await page.getByRole("heading", { name: /^1 de 40/ }).waitFor();

  await page.getByRole("link", { name: "1 h 00 min 2 de 40" }).click();
  await page.getByRole("heading", { name: /^2 de 40/ }).waitFor();
  await page.getByRole("link", { name: "Pregunta 1, correcta" }).click();
  await heading(page, 1).waitFor({ state: "attached" });
  expect(await optionsOf(page).getByRole("radio", { checked: true }).count()).toBe(1);
});

test("a discarded run leaves nothing in the progress", async () => {
  const page = await openMock({
    startedAt: Date.now(),
    answers: { "2026-1/mc1a": 0 },
    seconds: {},
  });
  await page.getByRole("button", { name: "Descartar" }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Descartar" }).click();
  await page.getByRole("button", { name: "Empezar" }).waitFor();
  expect(await savedRecords(page)).toHaveLength(0);
});

test("the formula sheet opens at the question's area, and the question can still be answered", async () => {
  const page = await openMock({ startedAt: Date.now(), answers: {}, seconds: {} });
  await page.getByRole("link", { name: "Seguir" }).click();
  await heading(page, 1).waitFor({ state: "attached" });
  await page.getByRole("button", { name: "Formulario" }).click();

  const sheet = page.getByRole("dialog", { name: "Formulario de 2017-2" });
  const open = sheet.getByRole("button", { expanded: true });
  await open.waitFor();
  expect(await open.innerText()).toBe("Mecánica clásica");

  const option = optionsOf(page).first();
  await option.click({ position: { x: 20, y: 20 } });
  expect(await option.getByRole("radio").isChecked()).toBe(true);
  expect(await sheet.isVisible()).toBe(true);
});

test("the next question opens from its top", async () => {
  const page = await openMock({ startedAt: Date.now(), answers: {}, seconds: {} });
  await page.getByRole("link", { name: "Seguir" }).click();
  await heading(page, 1).waitFor({ state: "attached" });
  await page.mouse.wheel(0, 400);

  await page.getByRole("link", { name: "Saltar", exact: true }).click();
  await heading(page, 2).waitFor({ state: "attached" });
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
});

test("the second round goes only through what was skipped or marked", async () => {
  const page = await openMock();
  const follow = (name: string) => page.getByRole("link", { name, exact: true }).click();
  const isAt = (number: number) => heading(page, number).waitFor({ state: "attached" });

  await page.getByRole("button", { name: "Empezar" }).click();
  await isAt(1);
  await follow("Saltar");
  await isAt(2);
  await optionsOf(page).first().click();
  await follow("Siguiente");
  await isAt(3);
  await optionsOf(page).first().click();
  await page.getByRole("button", { name: "Marcar" }).click();

  await follow("3 de 40");
  await page.getByRole("link", { name: "Pregunta 3, respondida, marcada" }).waitFor();
  await follow("Volver a las 2 pendientes");
  await isAt(1);
  await follow("Saltar");
  await isAt(3);

  await follow("Revisar");
  await follow("Seguir");
  await isAt(4);
});
