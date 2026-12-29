// Draws the picture that a shared link shows: the light of its questions and
// the name of the page.

import { readFileSync } from "node:fs";
import { createRequire } from "node:module";

import { Resvg } from "@resvg/resvg-js";

import type { AreaId } from "../src/content/types.ts";
import { placeLines } from "../src/practice/spectrum.ts";
import { escapeText } from "./figure.ts";
import type { Preview } from "./pages.ts";

const WIDTH = 1200;
const HEIGHT = 630;
const LIGHT = 300;
const MARGIN = 72;

/** Largest size of the title, and how wide its letters are on average for it. */
const TITLE_SIZE = 92;
const LETTER_WIDTH = 0.56;

/** Colours to mix in each area, enough to follow the curve that CSS draws. */
const STEPS = 8;

const { resolve } = createRequire(import.meta.url);
const FONTS = ["400Regular/Inter_400Regular.ttf", "700Bold/Inter_700Bold.ttf"].map((file) =>
  resolve(`@expo-google-fonts/inter/${file}`),
);
const COLOURS = readFileSync(new URL("../src/areas.css", import.meta.url), "utf8");
const DARK = /--spectrum-dark: (#\w+)/.exec(COLOURS)![1]!;

export function drawPreview(preview: Preview): Uint8Array {
  const drawing = new Resvg(previewSvg(preview), {
    font: { fontFiles: FONTS, loadSystemFonts: false, defaultFontFamily: "Inter" },
  });
  return drawing.render().asPng();
}

function previewSvg({ title, detail, areas, questions }: Preview): string {
  const lines = placeLines(areas, questions).map(
    ({ from, width }) => `M${from * WIDTH} 0h${width * WIDTH}v${LIGHT}h${-width * WIDTH}z`,
  );
  const size = Math.min(TITLE_SIZE, (WIDTH - 2 * MARGIN) / (title.length * LETTER_WIDTH));

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" font-family="Inter">
  <linearGradient id="light">${gradientStops(areas)}</linearGradient>
  <rect width="100%" height="100%" fill="${DARK}"/>
  <rect width="100%" height="${LIGHT}" fill="url(#light)"/>
  <path d="${lines.join("")}" fill="${DARK}"/>
  <text x="${MARGIN}" y="462" fill="#fff" font-size="${size}" font-weight="700" letter-spacing="${-0.03 * size}">${escapeText(title)}</text>
  <text x="${MARGIN}" y="540" fill="#b4b4b4" font-size="36">${escapeText(detail)}</text>
</svg>`;
}

type Oklch = [lightness: number, chroma: number, hue: number];

function gradientStops(areas: AreaId[]): string {
  const stops = areas.flatMap((area, place) => {
    const [from, to] = areaColours(area);
    return Array.from({ length: STEPS + 1 }, (_, step) => {
      const part = step / STEPS;
      const colour = from.map((value, index) => value + (to[index]! - value) * part) as Oklch;
      return `<stop offset="${(place + part) / areas.length}" stop-color="${toRgb(colour)}"/>`;
    });
  });
  return stops.join("");
}

/** The two ends of an area's light, from the site's own styles. */
function areaColours(area: AreaId): [Oklch, Oklch] {
  const rule = COLOURS.split(`[data-area="${area}"]`)[1]!;
  const [from, to] = [...rule.matchAll(/oklch\(([\d. ]+)\)/g)].map(
    ([, values]) => values!.split(" ").map(Number) as Oklch,
  );
  return [from!, to!];
}

/** The matrices of Björn Ottosson's Oklab. A colour that sRGB lacks is clipped. */
function toRgb([lightness, chroma, hue]: Oklch): string {
  const angle = (hue * Math.PI) / 180;
  const a = chroma * Math.cos(angle);
  const b = chroma * Math.sin(angle);

  const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3;

  const linear = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
  return `rgb(${linear.map(gammaEncoded).join(",")})`;
}

function gammaEncoded(value: number): number {
  const light = Math.min(Math.max(value, 0), 1);
  const encoded = light <= 0.0031308 ? 12.92 * light : 1.055 * light ** (1 / 2.4) - 0.055;
  return Math.round(encoded * 255);
}
