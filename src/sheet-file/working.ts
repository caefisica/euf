// The working of one sheet, set out for reading: writing at one size, whatever
// size its hand has, and blocks one under the other.

import type { InkStroke } from "@risinghq/ui/ink";

import { pieceOf } from "../ink/canvas.ts";
import { FIGURE_MARGIN, type FigurePicture } from "./figure-picture.tsx";
import { blocksOf, letterHeight, widthOf } from "../ink/ink-blocks.ts";
import { bandsOf, bandsThatFit, type Span } from "./ink-breaks.ts";
import { lineOf, type InkLine } from "../ink/ink-line.ts";
import { FULL_SIZE, PAGE_MARGIN, type PageFlow } from "./page-flow.ts";

/** How tall a letter is on the page, in points. The question has text of 12. */
const LETTER_ON_PAGE = 18;
/** The room between two blocks, in points. */
const BLOCK_GAP = 18;

export type WorkingBlock = {
  lines: InkLine[];
  /** The figures, when there is ink over them. */
  figures: FigurePicture | undefined;
  bands: Span[];
  left: number;
  width: number;
  /** Points in a sheet unit, on a page with room for it. */
  scale: number;
};

/** The question has the figures already. They come again only under ink. */
export function workingOf(
  strokes: InkStroke[],
  figures: FigurePicture | undefined,
  pageWidth: number,
): WorkingBlock[] {
  const lines = strokes.map(lineOf);
  const onFigures = figures ? lines.filter((line) => isOver(line, figures)) : [];
  const written = lines.filter((line) => !onFigures.includes(line));

  const letter = letterHeight(lines);
  const scale = Math.min(FULL_SIZE, LETTER_ON_PAGE / letter);
  const blocks = written.length ? blocksOf(written, letter, pageWidth / scale) : [];
  return [
    ...(onFigures.length ? [blockOf(onFigures, FULL_SIZE, figures)] : []),
    ...blocks.map((block) => blockOf(block, scale)),
  ];
}

function blockOf(lines: InkLine[], scale: number, figures?: FigurePicture): WorkingBlock {
  const boxes = [...lines, ...(figures ? [boxOf(figures)] : [])];
  const left = Math.min(...boxes.map((box) => box.left));
  return { lines, figures, bands: bandsOf(boxes), left, width: widthOf(boxes), scale };
}

const boxOf = ({ left, top, width, height }: FigurePicture) => ({
  left,
  top,
  right: left + width,
  bottom: top + height,
});

const isOver = (line: InkLine, { left, top, width, height }: FigurePicture): boolean =>
  line.left < left + width - FIGURE_MARGIN &&
  line.right > left + FIGURE_MARGIN &&
  line.top < top + height - FIGURE_MARGIN &&
  line.bottom > top + FIGURE_MARGIN;

export function placeWorking(flow: PageFlow, blocks: WorkingBlock[], pageWidth: number) {
  for (const [index, block] of blocks.entries()) {
    if (index) flow.advance(BLOCK_GAP);
    placeBlock(flow, block, pageWidth);
  }
}

function placeBlock(flow: PageFlow, block: WorkingBlock, pageWidth: number) {
  const tallest = Math.max(...block.bands.map(({ top, bottom }) => bottom - top));
  const scale = Math.min(block.scale, pageWidth / block.width, (flow.freshRoom - 1) / tallest);

  let left = block.bands;
  while (left.length) {
    const count = bandsThatFit(left, flow.room() / scale);
    if (count) {
      const top = left[0]!.top;
      const bottom = left[count - 1]!.bottom;
      draw(flow, block, { top, bottom }, scale);
      flow.advance((bottom - top) * scale);
      left = left.slice(count);
    }
    if (left.length) flow.nextPage();
  }
}

/** Draws what stands in a span of the sheet. */
function draw(flow: PageFlow, { lines, figures, left }: WorkingBlock, span: Span, scale: number) {
  const page = flow.page();
  const placeOnPage = (x: number, y: number) =>
    [PAGE_MARGIN + (x - left) * scale, flow.top() + (y - span.top) * scale] as const;
  const isInside = ({ top }: { top: number }) => top >= span.top && top <= span.bottom;

  if (figures && isInside(figures)) {
    const [boxLeft, top] = placeOnPage(figures.left, figures.top);
    const box = {
      left: boxLeft,
      top,
      width: figures.width * scale,
      height: figures.height * scale,
    };
    page.drawPicture(pieceOf(figures.canvas, 0, figures.height), box);
  }

  for (const { color, paths } of lines.filter(isInside)) {
    const placed = paths.map(({ width, places }) => ({
      width: width * scale,
      places: places.map(([x, y]) => placeOnPage(x, y)),
    }));
    page.drawLine(color, placed);
  }
}
