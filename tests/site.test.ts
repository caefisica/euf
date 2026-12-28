// Drives the built site in a browser: `bun run build` comes first.
import { readFileSync } from "node:fs";

import { chromium, type Browser, type Page } from "playwright";
import { preview, type Plugin, type PreviewServer } from "vite";
import { afterAll, beforeAll, expect, test } from "vitest";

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
  page.setDefaultTimeout(4000);
  await page.goto(path);
  return page;
};

const optionsOf = (page: Page) => page.getByRole("group", { name: "Opciones" }).locator("label");

test("an answer is checked, explained, saved and followed by another question", async () => {
  const page = await open("/pruebas/2025-1/mc1a?serie=practica");
  await optionsOf(page).filter({ hasText: "Apenas a afirmação II é correta" }).click();
  await page.getByRole("button", { name: "Comprobar" }).click();

  await page.getByRole("status").getByText("Correcto").waitFor();
  await page.getByRole("heading", { name: "Solución" }).waitFor();

  await page.getByRole("link", { name: "Siguiente" }).press("Enter");
  await page.getByRole("button", { name: "No sé" }).waitFor();
  expect(page.url()).not.toContain("mc1a");

  await page.goto("/");
  await page.getByRole("heading", { name: /^1 de \d+ bien respondidas/ }).waitFor();
});

test("the working on the sheet is there when the question is opened again", async () => {
  const page = await open("/pruebas/2025-1/mc1a");
  const clear = page.getByRole("button", { name: "Borrar todo" });
  const sheet = (await page.getByRole("img", { name: "Hoja para resolver" }).boundingBox())!;
  expect(await clear.isEnabled()).toBe(false);

  await page.mouse.move(sheet.x + 40, sheet.y + 40);
  await page.mouse.down();
  await page.mouse.move(sheet.x + 160, sheet.y + 120, { steps: 5 });
  await page.mouse.up();
  await expect.poll(() => clear.isEnabled()).toBe(true);

  await page.reload();
  await expect.poll(() => clear.isEnabled()).toBe(true);
});

test("the theory opens beside a question, which can still be answered", async () => {
  const page = await open("/pruebas/2025-1/mc1a");
  const theory = page.getByRole("dialog", { name: "Leyes de Newton" });
  await page.getByRole("button", { name: "Leyes de Newton" }).click();
  await theory.getByRole("heading", { name: "Ideas" }).waitFor();

  await optionsOf(page)
    .first()
    .click({ position: { x: 20, y: 20 } });
  expect(await page.getByRole("button", { name: "Comprobar" }).isEnabled()).toBe(true);
  expect(await theory.isVisible()).toBe(true);

  await theory.getByRole("button", { name: "Cerrar" }).click();
  await theory.waitFor({ state: "hidden" });
});

test("a line of the light names its question and opens it", async () => {
  const page = await open("/");
  const light = page.locator("nav a[aria-hidden]").first();
  await light.hover();
  const paper = /\d{4}-\d/.exec(await light.innerText())![0];

  await light.click();
  await page.waitForURL(`**/pruebas/${paper}/*`);
});

test("a finger reads a line before it opens the question", async () => {
  const page = await browser.newPage({ baseURL: server.resolvedUrls!.local[0]!, hasTouch: true });
  await page.goto("/");
  const light = page.locator("nav a[aria-hidden]").first();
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
        const path = request.url === "/sw.js" ? "sw.js" : "index.html";
        if (isPublished || !["/", "/sw.js"].includes(request.url!)) return next();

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

test("an open tab shows a published update when it is loaded again", async () => {
  const { server: updated, publish } = await serveWithUpdate();
  const page = await browser.newPage({ baseURL: updated.resolvedUrls!.local[0]! });
  const isOlder = async () => (await page.locator('meta[name="older-version"]').count()) === 1;
  await page.goto("/");
  await page.waitForFunction(() => navigator.serviceWorker.controller !== null);
  expect(await isOlder()).toBe(true);

  publish();
  await page.evaluate(async () => {
    const newWorker = new Promise((resolve) =>
      navigator.serviceWorker.addEventListener("controllerchange", resolve, { once: true }),
    );
    await (await navigator.serviceWorker.ready).update();
    await newWorker;
  });
  await page.reload();
  expect(await isOlder()).toBe(false);

  await page.close();
  await updated.close();
}, 30_000);

test("after one visit every question opens with no connection", async () => {
  const page = await open("/");
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.reload();

  await page.context().setOffline(true);
  await page.goto("/pruebas/2025-1/mc2b");
  await optionsOf(page).first().waitFor();
});
