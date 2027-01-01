/** How many dots a picture has for each sheet unit: about 290 per inch on paper. */
const SHARPNESS = 3;

/** What is on a canvas from `top` down, over its whole width. */
export function pieceOf(canvas: CanvasRenderingContext2D, top: number, height: number): ImageData {
  const from = Math.round(top * SHARPNESS);
  const to = Math.min(canvas.canvas.height, Math.round((top + height) * SHARPNESS));
  return canvas.getImageData(0, from, canvas.canvas.width, to - from);
}

/** A white canvas, to draw on in sheet units. */
export function blankCanvas(width: number, height: number): CanvasRenderingContext2D {
  const element = document.createElement("canvas");
  element.width = Math.ceil(width * SHARPNESS);
  element.height = Math.ceil(height * SHARPNESS);

  const canvas = element.getContext("2d", { willReadFrequently: true });
  if (!canvas) throw new Error("This browser has no canvas left to draw on");
  canvas.fillStyle = "#fff";
  canvas.fillRect(0, 0, element.width, element.height);
  canvas.scale(SHARPNESS, SHARPNESS);
  return canvas;
}
