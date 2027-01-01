// Puts one sheet on as many pages as it needs: the question as printed, and
// under it the working at a size to read.

import type { InkStroke } from "@risinghq/ui/ink";

import { pieceOf } from "../ink/canvas.ts";
import type { Color } from "../ink/ink-line.ts";
import type { FigurePicture } from "./figure-picture.tsx";
import type { Heading } from "./heading-picture.ts";
import { FULL_SIZE, PAGE_MARGIN, startFlow, type PageFlow } from "./page-flow.ts";
import type { PaperPicture } from "./paper-picture.tsx";
import type { PageSize, Pdf } from "./pdf.ts";
import { placeWorking, workingOf, type WorkingBlock } from "./working.ts";

export type SheetPages = {
  heading: Heading & { href: string };
  question: PaperPicture | undefined;
  /** The figures that lie on the sheet, which may have ink over them. */
  figures: FigurePicture | undefined;
  /** The rows that were typed, which come before the handwriting. */
  copy: PaperPicture | undefined;
  strokes: InkStroke[];
};

/** A4, in points. */
const UPRIGHT: PageSize = { width: 595, height: 842 };
const ON_ITS_SIDE: PageSize = { width: 842, height: 595 };
/** Working that an upright page would shrink further than this goes on its side. */
const LEAST_SHRINK = 0.65;

/** The room on each side of the rule after the question and after the typed rows. */
const RULE_GAP = 12;
const RULE: Color = [200, 200, 200];

export async function addSheetPages(pdf: Pdf, sheet: SheetPages): Promise<void> {
  const { heading, question, figures, copy, strokes } = sheet;
  const working = workingOf(strokes, figures, insideOf(UPRIGHT));
  const size = working.every(fitsUpright) ? UPRIGHT : ON_ITS_SIDE;

  const flow = await startFlow(pdf, size, heading);
  for (const picture of [question, copy]) {
    if (!picture) continue;
    placePicture(flow, picture);
    placeRule(flow, insideOf(size));
  }
  placeWorking(flow, working, insideOf(size));
  await flow.finish();
}

const insideOf = (size: PageSize) => size.width - 2 * PAGE_MARGIN;

const fitsUpright = ({ width, scale }: WorkingBlock): boolean =>
  insideOf(UPRIGHT) / width >= scale * LEAST_SHRINK;

/** A block that does not fit goes to the next page whole. */
function placePicture(flow: PageFlow, { canvas, width, height, blocks }: PaperPicture) {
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
