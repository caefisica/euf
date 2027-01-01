// Draws rows of handwriting as the reader knows them best: letters of one size,
// one row under the other, each with a red number and a rule after it.

import { letterHeight } from "../ink/ink-blocks.ts";
import { MAX_ROWS, MAX_SIDE } from "../sync/reading.ts";
import type { WrittenRow } from "./written-rows.ts";

export type RowsPicture = { rows: WrittenRow[]; picture: string };

type PlacedRow = { row: WrittenRow; scale: number; height: number };

/** How tall a letter is, in dots. Smaller ones are misread more often. */
const LETTER = 40;
/** A row taller than this is a drawing, or has one beside it. */
const MAX_ROW_HEIGHT = 480;
/** Where the writing starts, after the number. */
const MARGIN = 60;
/** The room over and under each row. */
const GAP = 20;

/** As many pictures as the rows need. */
export function picturesOf(rows: WrittenRow[]): RowsPicture[] {
  const letter = letterHeight(rows.flatMap(({ lines }) => lines));
  return batchesOf(rows.map((row) => place(row, letter))).map((batch) => ({
    rows: batch.map(({ row }) => row),
    picture: draw(batch),
  }));
}

function place(row: WrittenRow, letter: number): PlacedRow {
  const scale = Math.min(
    LETTER / letter,
    (MAX_SIDE - MARGIN - GAP) / row.width,
    MAX_ROW_HEIGHT / row.height,
  );
  return { row, scale, height: row.height * scale + 2 * GAP };
}

function batchesOf(rows: PlacedRow[]): PlacedRow[][] {
  const batches: PlacedRow[][] = [];
  let room = 0;
  for (const row of rows) {
    const batch = batches.at(-1);
    if (batch && batch.length < MAX_ROWS && row.height <= room) batch.push(row);
    else {
      batches.push([row]);
      room = MAX_SIDE;
    }
    room -= row.height;
  }
  return batches;
}

function draw(batch: PlacedRow[]): string {
  const width = MARGIN + Math.max(...batch.map(({ row, scale }) => row.width * scale)) + GAP;
  const height = batch.reduce((total, row) => total + row.height, 0);
  const canvas = whiteCanvas(Math.min(MAX_SIDE, width), Math.min(MAX_SIDE, height));

  let top = 0;
  for (const [index, placed] of batch.entries()) {
    drawNumber(canvas, index + 1, top + placed.height / 2);
    drawWriting(canvas, placed, top + GAP);
    top += placed.height;
    drawRule(canvas, top);
  }
  return canvas.canvas.toDataURL("image/png").replace("data:image/png;base64,", "");
}

function whiteCanvas(width: number, height: number): CanvasRenderingContext2D {
  const element = document.createElement("canvas");
  element.width = Math.floor(width);
  element.height = Math.floor(height);

  const canvas = element.getContext("2d");
  if (!canvas) throw new Error("This browser has no canvas left to draw on");
  canvas.fillStyle = "#fff";
  canvas.fillRect(0, 0, width, height);
  return canvas;
}

function drawNumber(canvas: CanvasRenderingContext2D, number: number, middle: number): void {
  canvas.fillStyle = "#c00";
  canvas.font = "22px sans-serif";
  canvas.textBaseline = "middle";
  canvas.fillText(String(number), 8, middle);
}

/** All in one ink: the colours say nothing about the formulas. */
function drawWriting(canvas: CanvasRenderingContext2D, { row, scale }: PlacedRow, top: number) {
  canvas.save();
  canvas.translate(MARGIN, top);
  canvas.scale(scale, scale);
  canvas.translate(-row.left, -row.top);
  canvas.strokeStyle = "#111";
  canvas.lineCap = "round";
  canvas.lineJoin = "round";

  for (const { width, places } of row.lines.flatMap(({ paths }) => paths)) {
    canvas.lineWidth = width;
    canvas.beginPath();
    for (const [x, y] of places) canvas.lineTo(x, y);
    canvas.stroke();
  }
  canvas.restore();
}

function drawRule(canvas: CanvasRenderingContext2D, y: number): void {
  canvas.fillStyle = "#ccc";
  canvas.fillRect(0, y - 1, canvas.canvas.width, 1);
}
