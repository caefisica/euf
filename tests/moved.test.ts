// The address that the site left. Nobody has moved yet, so the server here gives
// the app two addresses, and its own is the old one.
import { chromium, type Browser } from "playwright";
import { createServer, type Plugin, type ViteDevServer } from "vite";
import { afterAll, beforeAll, expect, test } from "vitest";

const NEW = "https://new.example";

let site: ViteDevServer;
let browser: Browser;

const addresses: Plugin = {
  name: "test-addresses",
  enforce: "pre",
  load(id) {
    if (!id.endsWith("/src/site.ts")) return;
    const old = new URL(site.resolvedUrls!.local[0]!).origin;
    return `export const ORIGIN = "${NEW}"; export const OLD_ORIGIN = "${old}";`;
  },
};

beforeAll(async () => {
  site = await createServer({
    plugins: [addresses],
    cacheDir: "node_modules/.vite-moved",
    server: { port: 0 },
    logLevel: "silent",
  });
  await site.listen();
  browser = await chromium.launch();
}, 60_000);

afterAll(async () => {
  await browser.close();
  await site.close();
});

test("the old address leads to the same page of the new one, and to the progress", async () => {
  const page = await browser.newPage({ baseURL: site.resolvedUrls!.local[0]! });
  // The server compiles the whole app for this first page, so the wait is below.
  await page.goto("/pruebas/2023-2", { waitUntil: "commit", timeout: 50_000 });

  const notice = page.getByRole("complementary", { name: "Nueva dirección" });
  await notice.getByText("Ahora estamos en new.example.").waitFor({ timeout: 50_000 });
  const onward = notice.getByRole("link", { name: "Ir al sitio nuevo" });
  expect(await onward.getAttribute("href")).toBe(`${NEW}/pruebas/2023-2`);

  await notice.getByRole("link", { name: "Llevar mi progreso" }).click();
  await page.getByRole("button", { name: "Guardar una copia" }).waitFor();
}, 60_000);
