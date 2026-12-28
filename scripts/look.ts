// Photographs pages of the built site at the three sizes it is made for.
// bun scripts/look.ts OUTDIR PATH...
import { chromium, type Page } from "playwright";
import { preview } from "vite";

const SIZES = {
  phone: { width: 390, height: 844 },
  tablet: { width: 820, height: 1180 },
  desktop: { width: 1440, height: 900 },
};
const SCHEMES = ["light", "dark"] as const;

const [outdir, ...paths] = process.argv.slice(2);
if (!outdir || !paths.length) throw new Error("usage: bun scripts/look.ts OUTDIR PATH...");

const server = await preview({ preview: { port: 0 }, logLevel: "silent" });
const origin = server.resolvedUrls!.local[0]!;
const browser = await chromium.launch();

const shots = Object.entries(SIZES).flatMap(([size, viewport]) =>
  SCHEMES.flatMap((colorScheme) => paths.map((path) => ({ size, viewport, colorScheme, path }))),
);
await Promise.all(shots.map(photograph));

await browser.close();
await server.close();

async function photograph({ size, viewport, colorScheme, path }: (typeof shots)[number]) {
  const page = await browser.newPage({ colorScheme, viewport, serviceWorkers: "block" });
  page.setDefaultTimeout(8000);
  report(page, `${path} ${size}`);

  const [address, solved] = path.split("!");
  await page.goto(new URL(address!, origin).href, { waitUntil: "networkidle" });
  if (solved !== undefined) await answer(page);

  const name = `${address!.replaceAll(/\W+/g, "-").replace(/^-/, "") || "home"}${solved === undefined ? "" : "-solved"}`;
  await page.screenshot({ path: `${outdir}/${name}.${size}.${colorScheme}.png`, fullPage: true });
}

/** A path that ends in `!` is photographed after one hint and an answer. */
async function answer(page: Page) {
  await page.getByRole("button", { name: "Pista" }).click();
  await page.getByRole("group", { name: "Opciones" }).locator("label").nth(1).click();
  await page.getByRole("button", { name: "Comprobar" }).click();
}

function report(page: Page, where: string) {
  page.on("pageerror", (error) => console.log(`${where}: ${error.message}`));
  page.on("console", (message) => {
    if (!message.text().includes("blocked by Playwright"))
      console.log(`${where}: ${message.text()}`);
  });
}
