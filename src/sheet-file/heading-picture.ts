// The heading of a printed sheet, as a picture: titles have letters, such as α
// or ₂, that a PDF cannot write without carrying a font.

import { blankCanvas } from "../ink/canvas.ts";

export type Heading = {
  /** Only the first page of a sheet has it. */
  title?: string;
  detail: string;
  /** The address of the question, as someone reads it. */
  address: string;
};

const LINE = 20;

/** Draws the heading `width` units wide. */
export async function headingPicture({ title = "", detail, address }: Heading, width: number) {
  const { fontFamily } = getComputedStyle(document.body);
  const strong = `600 16px ${fontFamily}`;
  const plain = `400 12px ${fontFamily}`;
  await Promise.all([
    document.fonts.load(strong, title),
    document.fonts.load(plain, detail + address),
  ]);

  const lines = title ? 2 : 1;
  const height = lines * LINE;
  const canvas = blankCanvas(width, height);
  const write = (text: string, line: number, font: string, color: string) => {
    canvas.font = font;
    canvas.fillStyle = color;
    canvas.fillText(text, 0, line * LINE - 5, width);
  };
  if (title) write(title, 1, strong, "#111");
  write(detail, lines, plain, "#555");
  canvas.textAlign = "right";
  canvas.fillText(address, width, height - 5);

  const { canvas: element } = canvas;
  return { picture: canvas.getImageData(0, 0, element.width, element.height), height };
}
