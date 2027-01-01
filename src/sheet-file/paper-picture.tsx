// Pictures a part of the page as it looks on white paper: text, formulas and
// figures. A PDF has no layout, and ours carries no fonts.

import { render, type JSX } from "@solidjs/web";

import { blankCanvas } from "../ink/canvas.ts";
import styles from "./paper-picture.module.css";
import { stylesFor } from "./paper-styles.ts";

const SVG = "http://www.w3.org/2000/svg";

/** Measures are in sheet units, which are CSS pixels. */
export type PaperPicture = {
  canvas: CanvasRenderingContext2D;
  width: number;
  height: number;
  /** Where each row of elements with `data-block` begins. A page can end before it. */
  blocks: number[];
};

export async function paperPicture(view: () => JSX.Element): Promise<PaperPicture> {
  const { paper, remove } = layOut(view);
  try {
    // Measuring it makes the browser ask for its fonts, and they change its size.
    paper.getBoundingClientRect();
    await document.fonts.ready;

    shrinkWideFormulas(paper);

    const box = paper.getBoundingClientRect();
    const width = Math.ceil(box.width);
    const height = Math.ceil(box.height);
    const canvas = blankCanvas(width, height);
    canvas.drawImage(await imageOf(paper, width, height), 0, 0, width, height);
    return { canvas, width, height, blocks: blocksOf(paper, box.top) };
  } finally {
    remove();
  }
}

/** Puts it on the page, where nobody sees it. */
function layOut(view: () => JSX.Element) {
  const holder = document.createElement("div");
  holder.className = styles.unseen!;
  holder.setAttribute("aria-hidden", "true");
  const paper = document.createElement("div");
  paper.className = styles.paper!;
  holder.append(paper);
  document.body.append(holder);
  const unmount = render(view, paper);

  const remove = () => {
    unmount();
    holder.remove();
  };
  return { paper, remove };
}

/** Nobody can scroll a formula on paper. */
function shrinkWideFormulas(paper: HTMLElement) {
  for (const formula of paper.querySelectorAll<HTMLElement>(".formula")) {
    const fit = formula.clientWidth / formula.scrollWidth;
    // A little less than what fits, for what rounding adds.
    if (fit < 1) formula.style.fontSize = `${Math.floor(fit * 98)}%`;
  }
}

function blocksOf(paper: HTMLElement, top: number): number[] {
  const blocks = [...paper.querySelectorAll("[data-block]")];
  return [...new Set(blocks.map((block) => block.getBoundingClientRect().top - top))];
}

async function imageOf(paper: HTMLElement, width: number, height: number) {
  const drawing = document.createElementNS(SVG, "svg");
  drawing.setAttribute("width", String(width));
  drawing.setAttribute("height", String(height));
  // It is the root of the picture, where the theme is set.
  drawing.setAttribute("data-theme", "light");
  drawing.style.colorScheme = "only light";

  const rules = document.createElementNS(SVG, "style");
  rules.textContent = await stylesFor(paper);
  const page = document.createElementNS(SVG, "foreignObject");
  page.setAttribute("width", "100%");
  page.setAttribute("height", "100%");
  page.append(paper.cloneNode(true));
  drawing.append(rules, page);

  const image = new Image();
  const text = new XMLSerializer().serializeToString(drawing);
  image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(text)}`;
  await image.decode();
  return image;
}
