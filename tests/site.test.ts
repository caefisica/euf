// Drives the built site in a browser: `bun run build` comes first.
import { readFileSync } from "node:fs";

import { chromium, type Browser, type Locator, type Page } from "playwright";
import { preview, type Plugin, type PreviewServer } from "vite";
import { afterAll, beforeAll, expect, test } from "vitest";

import { savedDrawings, savedRecords } from "./device-log.ts";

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

const open = async (path: string) => {
  const page = await browser.newPage({ baseURL: server.resolvedUrls!.local[0]! });
  page.setDefaultTimeout(15_000);
  await page.goto(path);
  return page;
};

const optionsOf = (page: Page) => page.getByRole("group", { name: "Opciones" }).locator("label");

const sheetOf = (page: Page) => page.getByRole("img", { name: "Hoja para resolver" });

test("an answer is checked, explained, saved and followed by another question", async () => {
  const page = await open("/pruebas/2025-1/mc1a?serie=practica");
  await optionsOf(page).filter({ hasText: "Apenas a afirmação II é correta" }).click();
  await page.getByRole("button", { name: "Comprobar" }).click();

  await page.getByRole("status").getByText("Correcto").waitFor();
  await page.getByRole("button", { name: "Solución" }).click();
  const solution = page.getByRole("dialog", { name: "Solución" });
  await solution.getByRole("heading", { name: "Resolución" }).waitFor();
  // Focus on a long formula further down would open the panel scrolled to it.
  const text = solution.getByRole("group", { name: "Solución" });
  await expect.poll(() => text.evaluate((part) => part === document.activeElement)).toBe(true);

  // The student may have gone back to the sheet, outside the panel.
  await page.getByRole("status").click();
  await page.keyboard.press("Escape");
  await solution.waitFor({ state: "hidden" });

  await page.getByRole("link", { name: "Siguiente" }).press("Enter");
  await page.getByRole("button", { name: "No sé" }).waitFor();
  expect(page.url()).not.toContain("mc1a");

  await page.goto("/");
  await page.getByRole("heading", { name: /^1 de \d+ bien respondidas/ }).waitFor();
});

test("an answer stays after a reload, and the question can be tried again with other values", async () => {
  const page = await open("/pruebas/2022-1/mc1a");
  const answerFirst = async () => {
    await optionsOf(page).first().click();
    await page.getByRole("button", { name: "Comprobar" }).click();
  };
  const chosen = () => page.locator("label:has(input:checked)").innerText();
  await answerFirst();
  await expect.poll(async () => (await savedRecords(page)).length).toBe(1);
  const given = await chosen();

  await page.goto("/");
  await page.goto("/pruebas/2022-1/mc1a");
  await page.getByRole("link", { name: "Siguiente" }).waitFor();
  expect(await chosen()).toBe(given);

  await page.getByRole("button", { name: "Reintentar" }).click();
  await page.getByRole("button", { name: "No sé" }).waitFor();
  expect(new URL(page.url()).search).toContain("valores=1");
  await answerFirst();
  await expect.poll(async () => (await savedRecords(page)).length).toBe(2);
  await page.reload();
  await page.getByRole("link", { name: "Siguiente" }).waitFor();
});

test("a written problem goes on from the part where it was left", async () => {
  const page = await open("/pruebas/2016-1/mc2");
  await page.getByRole("button", { name: "Resultado" }).click();
  await page.getByRole("button", { name: "Sí", exact: true }).click();
  await page.getByRole("button", { name: "Resultado" }).waitFor();
  const marks = () => page.locator("form").innerText();
  const left = await marks();

  await page.reload();
  await page.getByRole("button", { name: "Resultado" }).waitFor();
  expect(await marks()).toBe(left);
});

test("the figure of a statement shows once: on the sheet, or in the text on a phone", async () => {
  const page = await open("/pruebas/2023-2/em6a");
  await sheetOf(page).waitFor();
  await optionsOf(page).first().waitFor();

  const shown = (part: Locator) => part.getByRole("img").and(page.locator(".figure")).count();
  expect(await shown(optionsOf(page))).toBe(5);
  expect(await shown(page.locator("form"))).toBe(5);
  const inAll = await shown(page.locator("body"));
  expect(inAll).toBeGreaterThan(5);

  await page.setViewportSize({ width: 390, height: 800 });
  await expect.poll(() => shown(page.locator("form"))).toBe(inAll);
  await expect.poll(() => shown(page.locator("body"))).toBe(inAll);
});

test("a question that was moved aside stays there at the next one", async () => {
  const page = await open("/pruebas/2023-2/mc1a");
  const leftOf = async () => Math.round((await page.locator("form").boundingBox())!.x);
  const grip = page.getByRole("button", { name: "Mover la pregunta con las flechas" });
  await grip.waitFor();
  const start = await leftOf();

  const handle = (await grip.boundingBox())!;
  await page.mouse.move(handle.x + handle.width / 2, handle.y + handle.height / 2);
  await page.mouse.down();
  await page.mouse.move(handle.x + handle.width / 2 + 100, handle.y + 60, { steps: 5 });
  await page.mouse.up();
  await expect.poll(leftOf).toBe(start + 100);

  await page.getByRole("button", { name: "No sé" }).click();
  await page.getByRole("link", { name: "Siguiente" }).click();
  await page.waitForURL("**/mc1b");
  await expect.poll(leftOf).toBe(start + 100);

  await grip.press("Home");
  await expect.poll(leftOf).toBe(start);
});

test("the reviews that are due count down to an end", async () => {
  const page = await open("/");
  const twoDaysAgo = Date.now() - 48 * 60 * 60 * 1000;
  const misses = ["2025-1/mc1a", "2025-1/em1a"].map((question) => ({
    question,
    right: false,
    at: twoDaysAgo,
  }));
  await page.evaluate(
    (saved) => localStorage.setItem("euf:attempts", saved),
    JSON.stringify(misses),
  );
  await page.reload();

  const review = async (left: string) => {
    await page.getByText(left, { exact: true }).waitFor();
    await page.getByRole("button", { name: "No sé" }).click();
    await page.getByRole("link", { name: "Siguiente" }).click();
  };
  await page.getByRole("link", { name: "Hacer 2 repasos" }).click();
  await review("Quedan 2 repasos");
  await review("Queda 1 repaso");

  await page.getByRole("heading", { name: "Estás al día" }).waitFor();
  await page.getByRole("link", { name: "Seguir practicando" }).click();
  await page.getByRole("button", { name: "No sé" }).waitFor();
});

test("a written problem that was missed comes back, and is marked part by part", async () => {
  const page = await open("/");
  const miss = { question: "2016-1/mc2", right: false, at: Date.now() - 48 * 60 * 60 * 1000 };
  await page.evaluate(
    (saved) => localStorage.setItem("euf:attempts", saved),
    JSON.stringify([miss]),
  );
  await page.reload();
  await page.getByRole("link", { name: "Hacer 1 repaso" }).click();
  await page.waitForURL("**/2016-1/mc2?**");

  const mark = async (cameOut: "Sí" | "No") => {
    await page.getByRole("button", { name: "Resultado" }).click();
    await page.getByRole("button", { name: cameOut, exact: true }).click();
  };
  await mark("Sí");
  await mark("No");
  await mark("Sí");
  await mark("Sí");

  await page.getByRole("status").getByText("3 de 4 partes bien").waitFor();
  const saved = async () => (await savedRecords(page)).at(-1);
  const parts = [true, false, true, true];
  await expect.poll(saved).toMatchObject({ question: "2016-1/mc2", right: false, parts });

  await page.getByRole("link", { name: "Siguiente" }).click();
  await page.getByRole("heading", { name: "Estás al día" }).waitFor();
});

/**
 * Draws a line on the empty sheet, right of the question, and waits until it is
 * saved. `sheets` is how many the browser then has.
 */
const draw = async (page: Page, width: number, sheets = 1) => {
  await sheetOf(page).waitFor();
  const question = (await page.locator("form").boundingBox())!;
  const left = question.x + question.width + 40;
  await page.mouse.move(left, 200);
  await page.mouse.down();
  await page.mouse.move(left + width, 280, { steps: 5 });
  await page.mouse.up();
  await expect.poll(async () => (await savedDrawings(page)).length).toBe(sheets);
};

test("the working is on the sheet when the question is opened again", async () => {
  const page = await open("/pruebas/2025-1/mc1a");
  // There is something to clear only once there is a drawing.
  const clear = page.getByRole("button", { name: "Borrar todo" });
  await draw(page, 120);
  await expect.poll(() => clear.isVisible()).toBe(true);

  await page.reload();
  await expect.poll(() => clear.isVisible()).toBe(true);
});

test("the working downloads as a PDF with a page for each sheet", async () => {
  const page = await open("/pruebas/2023-2/em6a");
  const download = async () => {
    const [file] = await Promise.all([
      page.waitForEvent("download"),
      page.getByRole("button", { name: "Descargar en PDF" }).click(),
    ]);
    const pages = readFileSync(await file.path(), "latin1").match(/\/Type\/Page\//g);
    return { name: file.suggestedFilename(), pages: pages?.length };
  };

  await draw(page, 120);
  expect(await download()).toEqual({ name: "euf-2023-2-em6a.pdf", pages: 1 });

  await page.goto("/pruebas/2016-1/mc1");
  await draw(page, 120, 2);
  await page.goto("/cuenta");
  const all = await download();
  expect(all.name).toMatch(/^hojas-euf-\d{4}-\d\d-\d\d\.pdf$/);
  expect(all.pages).toBe(2);
});

test("a phone shows the question alone until the sheet is asked for", async () => {
  const page = await open("/pruebas/2025-1/mc1a");
  await page.setViewportSize({ width: 390, height: 844 });
  await optionsOf(page).first().waitFor();
  expect(await sheetOf(page).isVisible()).toBe(false);

  const toggle = page.getByRole("button", { name: "Hoja", exact: true });
  await toggle.click();
  await sheetOf(page).waitFor();
  await toggle.click();
  await sheetOf(page).waitFor({ state: "hidden" });
});

test("the button to go on stays inside a phone's screen", async () => {
  const page = await open("/pruebas/2025-1/mc1a");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("button", { name: "No sé" }).click();

  const next = page.getByRole("link", { name: "Siguiente" });
  await next.waitFor();
  const box = (await next.boundingBox())!;
  expect(box.x + box.width).toBeLessThanOrEqual(390);
});

const load = async (page: Page, buffer: Buffer) => {
  await page.goto("/cuenta");
  const file = { name: "progreso.euf", mimeType: "", buffer };
  await page.getByLabel("Archivo de la copia").setInputFiles(file);
};

test("a copy carries the progress to another browser, and only adds to it", async () => {
  const giveUpOn = async (code: string, width: number) => {
    const page = await open(`/pruebas/2025-1/${code}`);
    await draw(page, width);
    await page.getByRole("button", { name: "No sé" }).click();
    await expect.poll(async () => (await savedRecords(page)).length).toBe(1);
    return page;
  };
  const old = await giveUpOn("mc1a", 80);
  const used = await giveUpOn("mc1a", 160);
  const fresh = await open("/");

  await old.goto("/cuenta");
  const [download] = await Promise.all([
    old.waitForEvent("download"),
    old.getByRole("button", { name: "Guardar una copia" }).click(),
  ]);
  expect(download.suggestedFilename()).toMatch(/^progreso-\d{4}-\d\d-\d\d\.euf$/);
  const copy = readFileSync(await download.path());

  await load(fresh, copy);
  await fresh.getByText("Se agregó: 1 respuesta y 1 hoja.").waitFor();
  expect(await savedRecords(fresh)).toEqual(await savedRecords(old));
  expect(await savedDrawings(fresh)).toEqual(await savedDrawings(old));
  await load(fresh, copy);
  await fresh.getByText("Ya tenías todo lo que trae esa copia.").waitFor();

  // The drawing made later on the same sheet stays.
  const newer = await savedDrawings(used);
  await load(used, copy);
  await used.getByText("Se agregó: 1 respuesta.").waitFor();
  expect(await savedRecords(used)).toHaveLength(2);
  expect(await savedDrawings(used)).toEqual(newer);

  await load(used, copy.subarray(0, 60));
  await used.getByText("Ese archivo no es una copia del EUF o está dañado.").waitFor();
  expect(await savedRecords(used)).toHaveLength(2);
});

test("a device that refuses to save says so, and keeps every answer until it can", async () => {
  const page = await open("/pruebas/2023-2/mc1a");
  await page.evaluate(() => {
    const begin = IDBDatabase.prototype.transaction;
    IDBDatabase.prototype.transaction = function (stores, mode) {
      if (mode === "readwrite") throw new DOMException("full", "QuotaExceededError");
      return begin.call(this, stores, mode);
    };
    addEventListener("make-room", () => (IDBDatabase.prototype.transaction = begin));
  });
  const giveUp = page.getByRole("button", { name: "No sé" });
  const next = page.getByRole("link", { name: "Siguiente" });
  await giveUp.click();
  await page.getByText("No se pudo guardar", { exact: true }).waitFor();
  await page.getByRole("button", { name: "Entendido" }).click();
  await page.getByText("No se pudo guardar", { exact: true }).waitFor({ state: "hidden" });

  await next.click();
  await page.waitForURL("**/mc1b");
  await giveUp.click();
  await next.click();
  await page.waitForURL("**/mc2a");
  await page.evaluate(() => dispatchEvent(new Event("make-room")));
  await giveUp.click();
  await expect.poll(async () => (await savedRecords(page)).length).toBe(3);

  await page.goto("/pruebas/2023-2");
  await page.getByText("Malas 3").waitFor();
});

test("tabs that are open together show and keep the answers of each other", async () => {
  const context = await browser.newContext({ baseURL: server.resolvedUrls!.local[0]! });
  const tabs = await Promise.all(
    ["", "/mc1a", "/mc1b"].map(async (path) => {
      const tab = await context.newPage();
      await tab.goto(`/pruebas/2023-2${path}`);
      await tab.locator("main h1").first().waitFor({ state: "attached" });
      return tab;
    }),
  );

  const [paper, ...questions] = tabs as [Page, Page, Page];
  await Promise.all(
    questions.map((question) => question.getByRole("button", { name: "No sé" }).click()),
  );
  await paper.getByText("Malas 2").waitFor();
  expect(await savedRecords(paper)).toHaveLength(2);
});

test("a tab that asks for a file of an older version loads the current one", async () => {
  const page = await browser.newPage({
    baseURL: server.resolvedUrls!.local[0]!,
    serviceWorkers: "block",
  });
  await page.goto("/");
  await page.getByRole("link", { name: "El EUF" }).waitFor();

  // The page's own files are gone once, as they are after an update.
  let isGone = true;
  await page.route("**/files/*.js", (route) =>
    isGone ? route.fulfill({ status: 404 }) : route.fallback(),
  );
  page.on("request", (request) => {
    if (request.isNavigationRequest()) isGone = false;
  });
  const reloaded = page.waitForEvent("load");
  await page.getByRole("link", { name: "El EUF" }).click();
  await reloaded;

  // It may load again before or after the address changes, and the page of the
  // exam has another link that ends in these words.
  await page.getByRole("link", { name: "El EUF", exact: true }).click();
  await page.waitForURL("**/examen");
  await page.getByRole("heading", { level: 1 }).waitFor();
});

test("the help opens beside a question, which can still be answered", async () => {
  const page = await open("/pruebas/2025-1/mc1a");
  const help = page.getByRole("dialog", { name: "Ayuda" });
  await page.getByRole("button", { name: "Ayuda" }).click();
  await help.getByRole("button", { name: "Ver una pista" }).click();
  await help.getByRole("button", { name: "Ver otra pista" }).waitFor();
  expect(await help.getByRole("list", { name: "Pistas" }).getByRole("listitem").count()).toBe(1);

  await help.getByRole("button", { name: "Teoría" }).click();
  await help.getByRole("heading", { name: "Leyes de Newton" }).waitFor();

  await optionsOf(page)
    .first()
    .click({ position: { x: 20, y: 20 } });
  expect(await page.getByRole("button", { name: "Comprobar" }).isEnabled()).toBe(true);
  expect(await help.isVisible()).toBe(true);

  await help.getByRole("button", { name: "Cerrar" }).click();
  await help.waitFor({ state: "hidden" });
});

test("a question is answered and left with the keyboard alone", async () => {
  const page = await open("/pruebas/2023-2/mc1a");
  await optionsOf(page).first().waitFor();
  await page.keyboard.press("Enter");
  await page.keyboard.press("b");
  expect(await optionsOf(page).nth(1).getByRole("radio").isChecked()).toBe(true);

  await page.keyboard.press("Enter");
  await page.getByRole("status").waitFor();

  await page.keyboard.press("ArrowRight");
  await page.waitForURL("**/pruebas/2023-2/mc1b");
});

test("the panel of a paper goes to another of its questions and closes", async () => {
  const page = await open("/pruebas/2023-2/mc1a");
  const panel = page.getByRole("dialog", { name: "Examen 2023-2" });
  const trigger = page.getByRole("button", { name: "2023-2 · 1" });
  await trigger.click();
  await panel.locator('[aria-current="page"]').click();
  await panel.waitFor({ state: "hidden" });

  await trigger.click();
  await panel.getByRole("link").nth(3).click();
  await page.getByRole("button", { name: "2023-2 · 4" }).waitFor();
  await panel.waitFor({ state: "hidden" });
});

test("a paper goes on where it was left, and keeps its filter on the way back", async () => {
  const page = await open("/pruebas/2023-2");
  await page.getByRole("link", { name: "Empezar" }).click();
  await page.getByRole("button", { name: "No sé" }).click();
  await page.getByRole("status").getByText("Cuenta como mala").waitFor();

  await page.goto("/pruebas/2023-2");
  await page.getByText("Malas 1").click();
  const rows = page.getByRole("main").getByRole("listitem");
  await expect.poll(() => rows.count()).toBe(1);

  await rows.getByRole("link").click();
  await page.getByRole("button", { name: "2023-2 · 1" }).waitFor();
  await page.goBack();
  await expect.poll(() => rows.count()).toBe(1);

  await page.getByRole("link", { name: "Continuar" }).click();
  await page.getByRole("button", { name: "2023-2 · 2" }).waitFor();
});

test("a line of the light names its question and opens it", async () => {
  const page = await open("/");
  const light = page.locator("main a[aria-hidden]").first();
  await light.hover();
  const paper = /\d{4}-\d/.exec(await light.innerText())![0];

  await light.click();
  await page.waitForURL(`**/pruebas/${paper}/*`);
});

test("a finger reads a line before it opens the question", async () => {
  const page = await browser.newPage({ baseURL: server.resolvedUrls!.local[0]!, hasTouch: true });
  await page.goto("/");
  const light = page.locator("main a[aria-hidden]").first();
  await light.tap();
  const label = light.getByText(/\d{4}-\d/);
  const paper = /\d{4}-\d/.exec(await label.innerText())![0];
  expect(new URL(page.url()).pathname).toBe("/");

  await label.tap();
  await page.waitForURL(`**/pruebas/${paper}/*`);
});

/** Serves the built site as an older version until `publish` is called. */
const serveWithUpdate = async () => {
  let isPublished = false;
  const olderVersion: Plugin = {
    name: "older-version",
    configurePreviewServer({ middlewares }) {
      middlewares.use((request, response, next) => {
        const path = { "/": "index.html", "/app": "app.html", "/sw.js": "sw.js" }[request.url!];
        if (isPublished || !path) return next();

        const newer = readFileSync(`dist/${path}`, "utf8");
        const older = newer
          .replace('const CACHE = "euf-', 'const CACHE = "euf-older-')
          .replace("<head>", '<head><meta name="older-version">');
        response.setHeader("Content-Type", path === "sw.js" ? "text/javascript" : "text/html");
        response.end(older);
      });
    },
  };
  const updated = await preview({
    preview: { port: 0 },
    logLevel: "silent",
    plugins: [olderVersion],
  });
  return { server: updated, publish: () => (isPublished = true) };
};

const isOlder = async (page: Page) =>
  (await page.locator('meta[name="older-version"]').count()) === 1;

test("a published update shows by itself, except on a tab that is in use", async () => {
  const { server: updated, publish } = await serveWithUpdate();
  const context = await browser.newContext({ baseURL: updated.resolvedUrls!.local[0]! });

  const inUse = await context.newPage();
  await inUse.goto("/");
  await inUse.waitForFunction(() => navigator.serviceWorker.controller !== null);
  await inUse.locator("h1").first().click();

  // Playwright's queries count as a click, so this tab is only opened.
  const untouched = await context.newPage();
  const opened = await untouched.goto("/");
  expect(await opened!.text()).toContain("older-version");

  publish();
  const loadedAgain = untouched.waitForEvent("load");
  await inUse.evaluate(async () => {
    const newWorker = new Promise((resolve) =>
      navigator.serviceWorker.addEventListener("controllerchange", resolve, { once: true }),
    );
    await (await navigator.serviceWorker.ready).update();
    await newWorker;
  });
  await loadedAgain;
  expect(await isOlder(untouched)).toBe(false);

  expect(await isOlder(inUse)).toBe(true);
  await inUse.reload();
  expect(await isOlder(inUse)).toBe(false);

  await context.close();
  await updated.close();
}, 30_000);

test("a page opens by itself once the app's missing file is there", async () => {
  const page = await browser.newPage({ baseURL: server.resolvedUrls!.local[0]! });
  let missing = 2;
  await page.route("**/files/index-*.js", (route) =>
    missing-- > 0 ? route.fulfill({ status: 404 }) : route.continue(),
  );

  await page.goto("/pruebas/2025-1/mc2b");
  await optionsOf(page).first().waitFor();
  expect(missing).toBeLessThan(0);
});

test("after one visit every question opens with no connection", async () => {
  const page = await open("/");
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.reload();

  await page.context().setOffline(true);
  await page.goto("/pruebas/2025-1/mc2b");
  await optionsOf(page).first().waitFor();
});
