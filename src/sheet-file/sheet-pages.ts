// Puts one sheet on as many pages as it needs: the question as printed, and
// under it the working at a size to read.

import type { InkStroke } from "@risinghq/ui/ink";

import { pieceOf } from "./canvas.ts";
import { FIGURE_MARGIN, type FigurePicture } from "./figure-picture.tsx";
import type { Heading } from "./heading-picture.ts";
import { bandsOf, bandsThatFit, type Span } from "./ink-breaks.ts";
import { lineOf, type InkLine } from "./ink-line.ts";
import { FULL_SIZE, PAGE_MARGIN, startFlow, type PageFlow } from "./page-flow.ts";
import type { PaperPicture } from "./paper-picture.tsx";
import type { Color, PageSize, Pdf } from "./pdf.ts";

export type SheetPages = {
  heading: Heading & { href: string };
  question: PaperPicture | undefined;
  /** The figures that lie on the sheet, which may have ink over them. */
  figures: FigurePicture | undefined;
  strokes: InkStroke[];
};

/** A4, in points. */
const UPRIGHT: PageSize = { width: 595, height: 842 };
const ON_ITS_SIDE: PageSize = { width: 842, height: 595 };
/** A drawing that an upright page would shrink further than this goes on its side. */
const LEAST_SCALE = 0.5;

/** The room on each side of the rule between the question and the working. */
const RULE_GAP = 12;
const RULE: Color = [200, 200, 200];

type Working = {
  lines: InkLine[];
  figures: FigurePicture | undefined;
  bands: Span[];
  left: number;
  width: number;
};

export async function addSheetPages(pdf: Pdf, sheet: SheetPages): Promise<void> {
  const working = workingOf(sheet);
  const scaleOnUpright = insideOf(UPRIGHT) / working.width;
  const size = scaleOnUpright < LEAST_SCALE ? ON_ITS_SIDE : UPRIGHT;

  const flow = await startFlow(pdf, size, sheet.heading);
  if (sheet.question) {
    placeQuestion(flow, sheet.question);
    placeRule(flow, insideOf(size));
  }
  placeWorking(flow, working, insideOf(size));
  await flow.finish();
}

const insideOf = (size: PageSize) => size.width - 2 * PAGE_MARGIN;

/** The question has the figures already. They come again only under ink. */
function workingOf({ strokes, figures }: SheetPages): Working {
  const lines = strokes.map(lineOf);
  const printed = figures && lines.some((line) => isOver(line, figures)) ? figures : undefined;

  const boxes = [
    ...lines,
    ...(printed
      ? [
          {
            left: printed.left,
            top: printed.top,
            right: printed.left + printed.width,
            bottom: printed.top + printed.height,
          },
        ]
      : []),
  ];
  const left = Math.min(...boxes.map((box) => box.left));
  const right = Math.max(...boxes.map((box) => box.right));
  return { lines, figures: printed, bands: bandsOf(boxes), left, width: right - left };
}

const isOver = (line: InkLine, { left, top, width, height }: FigurePicture): boolean =>
  line.left < left + width - FIGURE_MARGIN &&
  line.right > left + FIGURE_MARGIN &&
  line.top < top + height - FIGURE_MARGIN &&
  line.bottom > top + FIGURE_MARGIN;

/** A block that does not fit goes to the next page whole. */
function placeQuestion(flow: PageFlow, { canvas, width, height, blocks }: PaperPicture) {
  for (const [index, top] of blocks.entries()) {
    const tall = (blocks[index + 1] ?? height) - top;
    if (tall * FULL_SIZE > flow.room()) flow.nextPage();

    const scale = Math.min(FULL_SIZE, flow.freshRoom / tall);
    const inside = width * FULL_SIZE;
    // Its own margin at the sides goes into that of the page.
    const left = PAGE_MARGIN - (inside - insideOf(UPRIGHT)) / 2;
    const box = { left, top: flow.top(), width: width * scale, height: tall * scale };
    flow.page().drawPicture(pieceOf(canvas, top, tall), box);
    flow.advance(box.height);
  }
}

function placeRule(flow: PageFlow, width: number) {
  const y = flow.top() + RULE_GAP;
  const places = [PAGE_MARGIN, PAGE_MARGIN + width].map((x) => [x, y] as const);
  flow.page().drawLine(RULE, [{ width: 0.75, places }]);
  flow.advance(2 * RULE_GAP);
}

function placeWorking(flow: PageFlow, working: Working, inside: number) {
  const tallest = Math.max(...working.bands.map(({ top, bottom }) => bottom - top));
  const scale = Math.min(FULL_SIZE, inside / working.width, (flow.freshRoom - 1) / tallest);

  let left = working.bands;
  while (left.length) {
    const count = bandsThatFit(left, flow.room() / scale);
    if (count) {
      const top = left[0]!.top;
      const bottom = left[count - 1]!.bottom;
      drawWorking(flow, working, { top, bottom }, scale);
      flow.advance((bottom - top) * scale);
      left = left.slice(count);
    }
    if (left.length) flow.nextPage();
  }
}

/** Draws what stands in a span of the sheet. */
function drawWorking(flow: PageFlow, working: Working, span: Span, scale: number) {
  const page = flow.page();
  const placeOnPage = (x: number, y: number) =>
    [PAGE_MARGIN + (x - working.left) * scale, flow.top() + (y - span.top) * scale] as const;
  const isInside = ({ top }: { top: number }) => top >= span.top && top <= span.bottom;

  const { figures } = working;
  if (figures && isInside(figures)) {
    const [left, top] = placeOnPage(figures.left, figures.top);
    const box = { left, top, width: figures.width * scale, height: figures.height * scale };
    page.drawPicture(pieceOf(figures.canvas, 0, figures.height), box);
  }

  for (const { color, paths } of working.lines.filter(isInside)) {
    const placed = paths.map(({ width, places }) => ({
      width: width * scale,
      places: places.map(([x, y]) => placeOnPage(x, y)),
    }));
    page.drawLine(color, placed);
  }
}
