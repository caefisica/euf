// Draws the PNG icons that phones ask for from the one vector icon.
import { chromium } from "playwright";

const PUBLIC = `${import.meta.dirname}/../public`;
const SIZES = [180, 192, 512];

const drawing = await Bun.file(`${PUBLIC}/icon.svg`).text();
const browser = await chromium.launch();

await Promise.all(SIZES.map(draw));
await browser.close();

async function draw(size: number) {
  const page = await browser.newPage({ viewport: { width: size, height: size } });
  // Phones round the corners themselves, so these are filled in.
  await page.setContent(
    `<style>body { margin: 0; background: #0a0a0b } svg { display: block }</style>${drawing}`,
  );
  await page.screenshot({ path: `${PUBLIC}/icon-${size}.png` });
}
