// Turns the figures printed on a sheet into a picture for paper: black on white.

import { render } from "@solidjs/web";

import { Content } from "../ui/content.tsx";
import styles from "./figure-picture.module.css";
import { blankCanvas } from "./canvas.ts";

/** Places are in sheet units, where a figure has its foot at 0 and its left edge at 0. */
export type FigurePicture = {
  picture: ImageData;
  left: number;
  top: number;
  width: number;
  height: number;
};

/** A long label may stick out of its drawing. */
const MARGIN = 32;

/** What a drawing gets from the page's styles. */
const PAINT = [
  "fill",
  "stroke",
  "stroke-width",
  "stroke-dasharray",
  "stroke-linecap",
  "stroke-linejoin",
  "opacity",
  "fill-opacity",
  "stroke-opacity",
] as const;

export async function figurePicture(html: string): Promise<FigurePicture | undefined> {
  if (!html) return undefined;

  const { paper, remove } = layOut(html);
  try {
    await loadFonts(paper);
    const box = paper.getBoundingClientRect();
    const width = Math.ceil(box.width) + 2 * MARGIN;
    const height = Math.ceil(box.height) + 2 * MARGIN;

    const canvas = blankCanvas(width, height);
    canvas.translate(MARGIN - box.left, MARGIN - box.top);
    const drawings = Array.from(paper.querySelectorAll("svg"));
    const shapes = await Promise.all(drawings.map(shapesOf));
    for (const shape of shapes)
      canvas.drawImage(shape.image, shape.left, shape.top, shape.width, shape.height);
    for (const label of paper.querySelectorAll("text")) paintLabel(canvas, label);

    return {
      picture: canvas.getImageData(0, 0, canvas.canvas.width, canvas.canvas.height),
      left: -MARGIN,
      top: -box.height - MARGIN,
      width,
      height,
    };
  } finally {
    remove();
  }
}

/** Puts the figures on the page, unseen, at the size they have on a sheet. */
function layOut(html: string) {
  const paper = document.createElement("div");
  paper.className = styles.paper!;
  paper.setAttribute("aria-hidden", "true");
  document.body.append(paper);
  const unmount = render(() => <Content html={html} />, paper);

  const remove = () => {
    unmount();
    paper.remove();
  };
  return { paper, remove };
}

/** A canvas does not wait for a font that is still loading. */
const loadFonts = (paper: HTMLElement) =>
  Promise.all(
    Array.from(paper.querySelectorAll("text"), (label) =>
      document.fonts.load(getComputedStyle(label).font, label.textContent),
    ),
  );

/** Everything but the letters: a drawing on its own cannot use the page's fonts. */
async function shapesOf(drawing: SVGSVGElement) {
  const box = drawing.getBoundingClientRect();
  const view = drawing.viewBox.baseVal;
  const margin = (MARGIN * view.width) / box.width;
  const left = view.x - margin;
  const top = view.y - margin;

  const copy = withOwnPaint(drawing);
  copy.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  copy.setAttribute(
    "viewBox",
    `${left} ${top} ${view.width + 2 * margin} ${view.height + 2 * margin}`,
  );
  copy.setAttribute("width", String(box.width + 2 * MARGIN));
  copy.setAttribute("height", String(box.height + 2 * MARGIN));
  for (const label of copy.querySelectorAll("text")) label.remove();

  const image = new Image();
  image.src = `data:image/svg+xml,${encodeURIComponent(new XMLSerializer().serializeToString(copy))}`;
  await image.decode();
  return {
    image,
    left: box.left - MARGIN,
    top: box.top - MARGIN,
    width: box.width + 2 * MARGIN,
    height: box.height + 2 * MARGIN,
  };
}

function withOwnPaint(drawing: SVGSVGElement): SVGSVGElement {
  const copy = drawing.cloneNode(true) as SVGSVGElement;
  const copies = [copy, ...copy.querySelectorAll<SVGElement>("*")];
  const originals = [drawing, ...drawing.querySelectorAll<SVGElement>("*")];

  for (const [index, original] of originals.entries()) {
    const computed = getComputedStyle(original);
    for (const name of PAINT)
      copies[index]!.style.setProperty(name, computed.getPropertyValue(name));
  }
  return copy;
}

/** Paints each letter where the browser set it, so subscripts stay in place. */
function paintLabel(canvas: CanvasRenderingContext2D, label: SVGTextElement) {
  const toScreen = label.getScreenCTM();
  if (!toScreen) return;

  let index = 0;
  for (const piece of textNodes(label)) {
    const { font, fill } = getComputedStyle(piece.parentElement!);
    for (const letter of piece.data) {
      const place = label.getStartPositionOfChar(index);
      index += letter.length;

      canvas.save();
      canvas.transform(toScreen.a, toScreen.b, toScreen.c, toScreen.d, toScreen.e, toScreen.f);
      canvas.font = font;
      canvas.fillStyle = fill;
      canvas.fillText(letter, place.x, place.y);
      canvas.restore();
    }
  }
}

function textNodes(label: SVGTextElement): Text[] {
  const walker = document.createTreeWalker(label, NodeFilter.SHOW_TEXT);
  const found: Text[] = [];
  while (walker.nextNode()) found.push(walker.currentNode as Text);
  return found;
}
