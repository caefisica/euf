// Devices that share a practice, each a browser context, against the Worker in
// Cloudflare's runtime.
import { chromium, type Browser, type Page } from "playwright";
import { createServer, type ViteDevServer } from "vite";
import { afterAll, beforeAll, expect, test } from "vitest";
import { createTestHarness } from "wrangler";

const api = createTestHarness({ workers: [{ configPath: "wrangler.toml" }] });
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
}, 60_000);

afterAll(async () => {
  await browser.close();
  await site.close();
  await api.close();
});

const openDevice = async (path: string) => {
  const context = await browser.newContext({ baseURL: site.resolvedUrls!.local[0]! });
  const page = await context.newPage();
  page.setDefaultTimeout(15_000);
  await page.goto(path);
  await page.locator("main h1").first().waitFor({ state: "attached" });
  return page;
};

const answer = async (page: Page) => {
  await page
    .locator(".option")
    .first()
    .click({ position: { x: 20, y: 20 } });
  await page.getByRole("button", { name: "Comprobar" }).click();
  await page.getByRole("heading", { name: "Solución" }).waitFor();
};

const answered = (page: Page) =>
  page.evaluate(() => {
    const saved = JSON.parse(localStorage.getItem("euf:attempts") ?? "[]");
    return saved.map(({ question }: { question: string }) => question).toSorted();
  });

const inSync = (page: Page) =>
  page
    .getByRole("status")
    .getByText(/^Al día/)
    .waitFor();

const join = async (page: Page, code: string) => {
  await page.getByRole("textbox").fill(code);
  await page.getByRole("button", { name: "Unir" }).click();
};

test("devices that answer apart end with the same progress", async () => {
  const phone = await openDevice("/pruebas/2025-1/mc1a");
  const laptop = await openDevice("/pruebas/2025-1/em1a");
  await answer(phone);
  await answer(laptop);

  await phone.getByRole("link", { name: "Sincronizar" }).click();
  await phone.getByRole("button", { name: "Crear un código" }).click();
  await inSync(phone);
  const code = (await phone.locator("main h1").textContent())!.trim();

  await laptop.getByRole("link", { name: "Sincronizar" }).click();
  await join(laptop, "7K3M");
  await laptop.getByText("El código tiene 12 letras y números").waitFor();
  await join(laptop, "0000-0000-0000");
  await laptop.getByText("Ningún dispositivo usa este código").waitFor();
  await join(laptop, code.toLowerCase().replaceAll("-", " "));
  await inSync(laptop);
  await expect.poll(() => answered(laptop)).toEqual(["2025-1/em1a", "2025-1/mc1a"]);

  await laptop.goto("/pruebas/2025-1/te1a");
  await laptop.locator(".option").first().waitFor();
  await laptop.context().setOffline(true);
  await answer(laptop);
  await laptop.context().setOffline(false);

  const reopened = async () => {
    await phone.reload();
    await inSync(phone);
    return answered(phone);
  };
  await expect
    .poll(reopened, { timeout: 15_000 })
    .toEqual(["2025-1/em1a", "2025-1/mc1a", "2025-1/te1a"]);

  await phone.getByRole("button", { name: "Dejar de sincronizar" }).click();
  await phone.getByRole("button", { name: "Crear un código" }).waitFor();
  expect(await answered(phone)).toHaveLength(3);
}, 60_000);

test("a link from another device fills in its code", async () => {
  const phone = await openDevice("/sincronizar");
  await phone.getByRole("button", { name: "Crear un código" }).click();
  await inSync(phone);
  const code = (await phone.locator("main h1").textContent())!.trim();

  const tablet = await openDevice(`/sincronizar#${code}`);
  await tablet.getByRole("button", { name: "Unir" }).click();
  await tablet.getByRole("heading", { name: code }).waitFor();
  await inSync(tablet);
}, 60_000);
