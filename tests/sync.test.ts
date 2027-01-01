// Devices that share an account, each a browser context, against the Worker in
// Cloudflare's runtime.
import { chromium, type Browser, type Page } from "playwright";
import { createServer, type ViteDevServer } from "vite";
import { afterAll, beforeAll, expect, test } from "vitest";

import { savedAnswers } from "./device-log.ts";
import { startProviders, startWorker } from "./providers.ts";

const providers = await startProviders();
const { vars, secrets } = providers;
const api = startWorker({ vars, secrets });
let site: ViteDevServer;
let browser: Browser;

beforeAll(async () => {
  const { url } = await api.listen();
  site = await createServer({
    server: { port: 0, proxy: { "/api": { target: url.origin, changeOrigin: false } } },
    logLevel: "silent",
  });
  await site.listen();
  browser = await chromium.launch();

  // The server compiles the app for its first visitor, which is no test's wait.
  const visitor = await browser.newPage({ baseURL: site.resolvedUrls!.local[0]! });
  await visitor.goto("/pruebas/2025-1/mc1a", { timeout: 50_000 });
  await visitor.close();
}, 60_000);

afterAll(async () => {
  await browser.close();
  await site.close();
  await api.close();
  providers.close();
});

const openDevice = async (path: string) => {
  const context = await browser.newContext({ baseURL: site.resolvedUrls!.local[0]! });
  const page = await context.newPage();
  page.setDefaultTimeout(15_000);
  await page.goto(path);
  await page.locator("main h1").first().waitFor({ state: "attached" });
  return page;
};

/** Plays the provider's page, which sends the person back with this in the address. */
const providerSends = (page: Page, sent: Record<string, string>) =>
  page.route(/^https:\/\/(accounts\.google|github)\.com\//, (route) => {
    const asked = new URL(route.request().url()).searchParams;
    const back = new URL(asked.get("redirect_uri")!);
    back.search = new URLSearchParams({ ...sent, state: asked.get("state")! }).toString();
    return route.fulfill({ status: 302, headers: { Location: back.href } });
  });

const signInButton = (page: Page) => page.getByRole("button", { name: "Entrar con GitHub" });

const signIn = async (page: Page, email: string) => {
  await providerSends(page, { code: email });
  await page.getByRole("link", { name: "Entrar", exact: true }).click();
  await signInButton(page).click();
  await page.getByText(email).waitFor();
  await inSync(page);
};

/** Leaves a question, which has no link to the account, for the home page. */
const goHome = (page: Page) => page.getByRole("link", { name: "EUF, inicio" }).click();

/** Presses the button that asks, and then the one that does it. */
const confirm = async (page: Page, name: string) => {
  await page.getByRole("button", { name }).click();
  await page.getByRole("dialog").getByRole("button", { name }).click();
  await signInButton(page).waitFor();
};

const answer = async (page: Page) => {
  await page
    .getByRole("group", { name: "Opciones" })
    .locator("label")
    .first()
    .click({ position: { x: 20, y: 20 } });
  await page.getByRole("button", { name: "Comprobar" }).click();
  await page.getByRole("button", { name: "Solución" }).waitFor();
};

const answered = async (page: Page) =>
  (await savedAnswers(page)).map(({ question }) => question).toSorted();

const inSync = (page: Page) =>
  page
    .getByRole("status")
    .getByText(/^Al día/)
    .waitFor();

test("devices that answer apart end with the same progress", async () => {
  const phone = await openDevice("/pruebas/2025-1/mc1a");
  const laptop = await openDevice("/pruebas/2025-1/em1a");
  await answer(phone);
  await answer(laptop);

  await goHome(phone);
  await signIn(phone, "ana@example.com");
  expect(new URL(phone.url()).search).toBe("");
  await goHome(laptop);
  await signIn(laptop, "ana@example.com");
  await expect.poll(() => answered(laptop)).toEqual(["2025-1/em1a", "2025-1/mc1a"]);

  await laptop.goto("/pruebas/2025-1/te1a");
  await laptop.getByRole("group", { name: "Opciones" }).waitFor();
  await laptop.context().setOffline(true);
  await answer(laptop);
  await laptop.context().setOffline(false);

  const reopened = async () => {
    await phone.reload();
    await inSync(phone);
    return answered(phone);
  };
  const all = ["2025-1/em1a", "2025-1/mc1a", "2025-1/te1a"];
  await expect.poll(reopened, { timeout: 15_000 }).toEqual(all);

  // Someone else may use the device next, and the account still has it all.
  await confirm(phone, "Salir");
  expect(await answered(phone)).toEqual([]);
  await signIn(phone, "ana@example.com");
  await expect.poll(() => answered(phone)).toEqual(all);

  await confirm(phone, "Borrar la cuenta");
  expect(await answered(phone)).toEqual(all);
  await laptop.goto("/cuenta");
  await laptop.getByText("Tu sesión terminó").waitFor();
  expect(await answered(laptop)).toEqual(all);
}, 60_000);

test("what one person answered never enters the account of another", async () => {
  const shared = await openDevice("/pruebas/2025-1/mc1a");
  await goHome(shared);
  await signIn(shared, "eva@example.com");

  // Her session ends while she still has an answer to send.
  await shared.context().clearCookies();
  await shared.goto("/pruebas/2025-1/mc1a");
  await answer(shared);
  await shared.goto("/cuenta");
  await shared.getByText("Tu sesión terminó").waitFor();
  expect(await answered(shared)).toEqual(["2025-1/mc1a"]);

  await signIn(shared, "leo@example.com");
  expect(await answered(shared)).toEqual([]);

  await confirm(shared, "Salir");
  await signIn(shared, "eva@example.com");
  await expect.poll(() => answered(shared)).toEqual(["2025-1/mc1a"]);
}, 60_000);

/** Writes three rows of zigzags on the sheet, right of the question. */
const write = async (page: Page) => {
  const question = (await page.locator("form").boundingBox())!;
  const left = question.x + question.width + 60;
  for (const top of [150, 300, 450]) {
    /* oxlint-disable no-await-in-loop -- there is one mouse */
    await page.mouse.move(left, top);
    await page.mouse.down();
    await page.mouse.move(left + 40, top + 50, { steps: 4 });
    await page.mouse.move(left + 80, top, { steps: 4 });
    await page.mouse.up();
    /* oxlint-enable no-await-in-loop */
  }
};

test("the steps are checked once the student settles what the readers doubt", async () => {
  const laptop = await openDevice("/");
  await signIn(laptop, "iris@example.com");
  await laptop.goto("/pruebas/2025-1/mc1a");
  await laptop.getByRole("img", { name: "Hoja para resolver" }).waitFor();
  await write(laptop);

  await laptop.getByRole("button", { name: "Pasar a limpio" }).click();
  const panel = laptop.getByRole("dialog");
  await panel.getByRole("button", { name: "Pasar a limpio" }).click();
  const readings = panel.getByRole("group", { name: "Lecturas de esta línea" });
  await readings.waitFor();
  const check = panel.getByRole("button", { name: "Revisar pasos" });
  expect(await check.isVisible()).toBe(false);

  await readings.getByRole("button").first().click();
  await check.click();
  await panel.getByText("Cada línea sale de las anteriores.").waitFor();
}, 60_000);

/** An answer as it was saved before the log. */
const old = (code: string) => ({ question: `2025-1/${code}`, right: true, at: Date.now() });

test("answers saved before the log keep their account and what it already has", async () => {
  const device = await openDevice("/");
  await signIn(device, "rita@example.com");

  // Marked as sent, mc1a would only reach the server if the mark were lost.
  await device.evaluate(
    (saved) => {
      for (const [key, value] of Object.entries(saved)) {
        localStorage.setItem(key, JSON.stringify(value));
      }
    },
    {
      "euf:attempts": [{ ...old("mc1a"), synced: true }, old("em1a")],
      "euf:parked": { "hugo@example.com": [old("te1a")] },
    },
  );
  await device.reload();
  await inSync(device);
  expect(await answered(device)).toEqual(["2025-1/em1a", "2025-1/mc1a"]);
  const left = await device.evaluate(() => Object.keys(localStorage));
  expect(left).not.toContain("euf:attempts");
  expect(left).not.toContain("euf:parked");

  const another = await openDevice("/");
  await signIn(another, "rita@example.com");
  await expect.poll(() => answered(another)).toEqual(["2025-1/em1a"]);

  await confirm(device, "Salir");
  await signIn(device, "hugo@example.com");
  await expect.poll(() => answered(device)).toEqual(["2025-1/te1a"]);
}, 60_000);

test("someone who says no to the provider can try again", async () => {
  const phone = await openDevice("/cuenta");
  await providerSends(phone, { error: "access_denied" });
  const enter = signInButton(phone);
  const back = phone.waitForEvent("load");
  await enter.click();
  await back;
  await expect.poll(() => enter.isEnabled()).toBe(true);
  expect(new URL(phone.url()).search).toBe("");
}, 60_000);

test("an address that the provider did not verify is refused", async () => {
  const phone = await openDevice("/cuenta");
  await providerSends(phone, { code: "unverified@example.com" });
  await signInButton(phone).click();
  await phone.getByRole("alert").getByText("No se pudo confirmar tu correo").waitFor();
}, 60_000);
