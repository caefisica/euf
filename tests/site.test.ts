// Drives the built site in a browser: `bun run build` comes first.
import { chromium, type Browser } from "playwright";
import { preview, type PreviewServer } from "vite";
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

test("an answer is checked, explained, saved and followed by another question", async () => {
  const page = await open("/pruebas/2025-1/mc1a?serie=practica");
  await page.locator(".option", { hasText: "Apenas a afirmação II é correta" }).click();
  await page.getByRole("button", { name: "Comprobar" }).click();

  await page.getByRole("status").getByText("Correcto").waitFor();
  await page.getByRole("heading", { name: "Solución" }).waitFor();

  await page.getByRole("link", { name: "Siguiente" }).press("Enter");
  await page.getByRole("button", { name: "Comprobar" }).waitFor();
  expect(page.url()).not.toContain("mc1a");

  await page.goto("/");
  await page.getByRole("heading", { name: /^1 de \d+ bien respondidas/ }).waitFor();
});

test("the working on the sheet is there when the question is opened again", async () => {
  const page = await open("/pruebas/2025-1/mc1a");
  const clear = page.getByRole("button", { name: "Borrar todo" });
  const sheet = (await page.locator(".question-sheet canvas").boundingBox())!;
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

  await page
    .locator(".option")
    .first()
    .click({ position: { x: 20, y: 20 } });
  expect(await page.getByRole("button", { name: "Comprobar" }).isEnabled()).toBe(true);
  expect(await theory.isVisible()).toBe(true);

  await theory.getByRole("button", { name: "Cerrar" }).click();
  await theory.waitFor({ state: "hidden" });
});

test("after one visit every question opens with no connection", async () => {
  const page = await open("/");
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.reload();

  await page.context().setOffline(true);
  await page.goto("/pruebas/2025-1/mc2b");
  await page.locator(".option").first().waitFor();
});
