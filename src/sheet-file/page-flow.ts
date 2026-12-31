// Fills the pages of one sheet from top to foot. Each page starts with a
// heading that links to the question.

import { headingPicture, type Heading } from "./heading-picture.ts";
import type { PageSize, Pdf, PdfPage } from "./pdf.ts";

/** In points, as everything on a page. */
export const PAGE_MARGIN = 36;
const HEADING_GAP = 14;

/** Points in a sheet unit, which is a CSS pixel. */
export const FULL_SIZE = 0.75;

export type PageFlow = {
  page: () => PdfPage;
  /** Where the next thing goes, from the top of the page. */
  top: () => number;
  /** How much height the page has left. */
  room: () => number;
  /** How much a new page has. */
  freshRoom: number;
  /** Leaves this much height behind. */
  advance: (height: number) => void;
  nextPage: () => void;
  /** Waits until every page is written. */
  finish: () => Promise<void>;
};

type SheetHeading = Heading & {
  /** The whole address of the question. */
  href: string;
};

export async function startFlow(
  pdf: Pdf,
  size: PageSize,
  { href, ...heading }: SheetHeading,
): Promise<PageFlow> {
  const width = size.width - 2 * PAGE_MARGIN;
  const { title: _, ...running } = heading;
  const full = await headingPicture(heading, width / FULL_SIZE);
  const short = await headingPicture(running, width / FULL_SIZE);
  const foot = size.height - PAGE_MARGIN;
  const topUnder = (height: number) => PAGE_MARGIN + height * FULL_SIZE + HEADING_GAP;

  const pages: PdfPage[] = [];
  let page: PdfPage;
  let top: number;
  const start = ({ picture, height }: typeof full) => {
    page = pdf.addPage(size);
    pages.push(page);
    const box = { left: PAGE_MARGIN, top: PAGE_MARGIN, width, height: height * FULL_SIZE };
    page.drawPicture(picture, box);
    page.addLink(href, box);
    top = topUnder(height);
  };
  start(full);

  return {
    page: () => page,
    top: () => top,
    room: () => foot - top,
    freshRoom: foot - topUnder(short.height),
    advance: (height) => {
      top += height;
    },
    nextPage: () => start(short),
    finish: async () => {
      await Promise.all(pages.map((each) => each.finish()));
    },
  };
}
