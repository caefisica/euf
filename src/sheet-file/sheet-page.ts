// Puts the working of one sheet on one page: a heading, the figures and the ink.

import { inkLine, type InkSpot, type InkStroke } from "@risinghq/ui/ink";

import type { FigurePicture } from "./figure-picture.tsx";
import { headingPicture, type Heading } from "./heading-picture.ts";
import type { Box, Color, PageSize, Path, Pdf } from "./pdf.ts";

export type SheetPage = {
  heading: Heading;
  /** The whole address of the question. */
  href: string;
  figures: FigurePicture | undefined;
  strokes: InkStroke[];
};

/** An A4 page, in points. */
const SHORT_SIDE = 595;
const LONG_SIDE = 842;
const MARGIN = 36;
const HEADING_GAP = 14;

/** Points in a sheet unit, which is a CSS pixel. A small drawing keeps its size. */
const FULL_SIZE = 0.75;

const INKS: Record<InkStroke["color"], Color> = {
  ink: [17, 17, 17],
  blue: [29, 78, 216],
  red: [200, 38, 27],
};

/** How much a line's width may change before it takes a new part, in sheet units. */
const WIDTH_STEP = 0.12;

export async function addSheetPage(pdf: Pdf, { heading, href, figures, strokes }: SheetPage) {
  const lines = strokes.map((stroke) => ({ color: INKS[stroke.color], spots: inkLine(stroke) }));
  const drawn = boxAround(
    lines.flatMap(({ spots }) => spots),
    figures,
  );

  const size = sizeFor(drawn);
  const page = pdf.addPage(size);
  const inside = size.width - 2 * MARGIN;
  const { picture, height } = await headingPicture(heading, inside / FULL_SIZE);
  const headingBox = { left: MARGIN, top: MARGIN, width: inside, height: height * FULL_SIZE };
  await page.drawPicture(picture, headingBox);
  page.addLink(href, headingBox);

  const area = areaOf(size, headingBox.height);
  const scale = scaleFor(drawn, area);
  const placeOnPage = (x: number, y: number) =>
    [area.left + (x - drawn.left) * scale, area.top + (y - drawn.top) * scale] as const;

  if (figures) {
    const [left, top] = placeOnPage(figures.left, figures.top);
    const box = { left, top, width: figures.width * scale, height: figures.height * scale };
    await page.drawPicture(figures.picture, box);
  }
  for (const { color, spots } of lines) {
    const paths = pathsOf(spots).map(({ width, places }) => ({
      width: width * scale,
      places: places.map(([x, y]) => placeOnPage(x, y)),
    }));
    page.drawLine(color, paths);
  }
  await page.finish();
}

function boxAround(spots: InkSpot[], figures: FigurePicture | undefined): Box {
  let [left, top, right, bottom] = figures
    ? [figures.left, figures.top, figures.left + figures.width, figures.top + figures.height]
    : [Infinity, Infinity, -Infinity, -Infinity];

  for (const [x, y, radius] of spots) {
    left = Math.min(left, x - radius);
    top = Math.min(top, y - radius);
    right = Math.max(right, x + radius);
    bottom = Math.max(bottom, y + radius);
  }
  return { left, top, width: right - left, height: bottom - top };
}

/** Upright, unless the drawing comes out larger on its side. */
function sizeFor(drawn: Box): PageSize {
  const upright = { width: SHORT_SIDE, height: LONG_SIDE };
  const onItsSide = { width: LONG_SIDE, height: SHORT_SIDE };
  const scaleOn = (size: PageSize) => scaleFor(drawn, areaOf(size, 0));
  return scaleOn(onItsSide) > scaleOn(upright) ? onItsSide : upright;
}

/** What a page leaves for the drawing, under its heading. */
function areaOf({ width, height }: PageSize, headingHeight: number): Box {
  const top = MARGIN + headingHeight + HEADING_GAP;
  return { left: MARGIN, top, width: width - 2 * MARGIN, height: height - top - MARGIN };
}

const scaleFor = (drawn: Box, area: Box): number =>
  Math.min(FULL_SIZE, area.width / drawn.width, area.height / drawn.height);

/** Cuts a line where its width changes. The parts share their ends. */
function pathsOf(spots: InkSpot[]): Path[] {
  const [first] = spots;
  if (!first) return [];
  const [x, y, radius] = first;
  // A line without length still leaves its round ends: a dot.
  if (spots.length === 1)
    return [
      {
        width: 2 * radius,
        places: [
          [x, y],
          [x, y],
        ],
      },
    ];

  const paths: Path[] = [];
  let path: Path | undefined;
  for (const [index, [toX, toY, toRadius]] of spots.entries()) {
    if (!index) continue;
    const [fromX, fromY, fromRadius] = spots[index - 1]!;
    const width = fromRadius + toRadius;

    if (!path || Math.abs(path.width - width) > WIDTH_STEP) {
      path = { width, places: [[fromX, fromY]] };
      paths.push(path);
    }
    path.places.push([toX, toY]);
  }
  return paths;
}
