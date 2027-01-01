// A written line as a PDF draws it: parts that each have one width.

import { inkLine, type InkSpot, type InkStroke } from "@risinghq/ui/ink";

/** From 0 to 255 each. */
export type Color = readonly [red: number, green: number, blue: number];

/** A part of a line with one width, through two or more places. */
export type Path = { width: number; places: (readonly [x: number, y: number])[] };

export type InkLine = {
  color: Color;
  paths: Path[];
  left: number;
  top: number;
  right: number;
  bottom: number;
};

const INKS: Record<InkStroke["color"], Color> = {
  ink: [17, 17, 17],
  blue: [29, 78, 216],
  red: [200, 38, 27],
};

/** How much a line's width may change before it takes a new part, in sheet units. */
const WIDTH_STEP = 0.12;

export function lineOf(stroke: InkStroke): InkLine {
  const spots = inkLine(stroke);
  return {
    color: INKS[stroke.color],
    paths: pathsOf(spots),
    left: Math.min(...spots.map(([x, , radius]) => x - radius)),
    top: Math.min(...spots.map(([, y, radius]) => y - radius)),
    right: Math.max(...spots.map(([x, , radius]) => x + radius)),
    bottom: Math.max(...spots.map(([, y, radius]) => y + radius)),
  };
}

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
