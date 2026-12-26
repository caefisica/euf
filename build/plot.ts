// Graphs written as data in the content files, drawn as SVG in the text colour.

import { parse } from "yaml";

import { escapeText, figureHtml, letter } from "./figure.ts";

type Point = [x: number, y: number];

type Curve = {
  points: Point[];
  /** Joins the points with a smooth line instead of straight segments. */
  smooth?: boolean;
  dashed?: boolean;
};

type Label = { at: Point; text: string; anchor?: "start" | "middle" | "end" };

type PlotSpec = {
  alt: string;
  /** Axis names. */
  x: string;
  y: string;
  /** Units of a measured axis. Its name then sits clear of the tick labels. */
  xunit?: string;
  yunit?: string;
  /** The range each axis covers. */
  xs: Point;
  ys: Point;
  curves?: Curve[];
  marks?: Point[];
  /** Tick positions and what is written beside them. */
  xticks?: Record<string, string>;
  yticks?: Record<string, string>;
  /** Unlabelled ticks at every step. */
  xstep?: number;
  ystep?: number;
  grid?: boolean;
  /** Dashed guide lines at these values. */
  hlines?: number[];
  vlines?: number[];
  labels?: Label[];
  size?: Point;
};

const MARGIN = { top: 26, right: 26, bottom: 30, left: 44 };
const UNIT_LINE = 22;

export function plot(source: string): string {
  const spec = parse(source) as PlotSpec;
  if (!spec.alt) throw new Error("a plot needs an alt text");

  const [width, height] = spec.size ?? [360, 220];
  const place = placer(spec, width, height);
  const parts = [
    ...guides(spec, place),
    ...ticks(spec, place),
    axes(spec, place),
    ...(spec.curves ?? []).map((curve) => drawCurve(curve, place)),
    ...(spec.marks ?? []).map((point) => circle(place(point))),
    ...(spec.labels ?? []).map((label) => text(place(label.at), label.text, label.anchor)),
  ];

  const svg = `<svg width="${width}" viewBox="0 0 ${width} ${height}" fill="none" stroke="currentColor">${parts.join("")}</svg>`;
  return figureHtml(svg, spec.alt);
}

type Place = (point: Point) => Point;

function placer(spec: PlotSpec, width: number, height: number): Place {
  const [x0, x1] = spec.xs;
  const [y0, y1] = spec.ys;
  const bottom = MARGIN.bottom + (spec.xunit ? UNIT_LINE : 0);
  const inner = [width - MARGIN.left - MARGIN.right, height - MARGIN.top - bottom] as const;
  return ([x, y]) => [
    round(MARGIN.left + ((x - x0) / (x1 - x0)) * inner[0]),
    round(height - bottom - ((y - y0) / (y1 - y0)) * inner[1]),
  ];
}

function axes(spec: PlotSpec, place: Place): string {
  const [left, bottom] = place([spec.xs[0], spec.ys[0]]);
  const [right, top] = place([spec.xs[1], spec.ys[1]]);
  const [tipX, tipY] = [right + 12, top - 12];
  return [
    `<path d="M${left} ${tipY}V${bottom}H${tipX}" stroke-width="1.5"/>`,
    `<path d="M${left - 4} ${tipY + 8}L${left} ${tipY}L${left + 4} ${tipY + 8}M${tipX - 8} ${bottom - 4}L${tipX} ${bottom}L${tipX - 8} ${bottom + 4}" stroke-width="1.5"/>`,
    spec.yunit
      ? text([left + 12, tipY + 7], `${spec.y} (${spec.yunit})`)
      : text([left - 10, tipY + 6], spec.y, "end"),
    spec.xunit
      ? text([(left + right) / 2, bottom + 20 + UNIT_LINE], `${spec.x} (${spec.xunit})`, "middle")
      : text([tipX, bottom + 20], spec.x, "middle"),
  ].join("");
}

function guides(spec: PlotSpec, place: Place): string[] {
  const [x0, x1] = spec.xs;
  const [y0, y1] = spec.ys;
  const lines: [Point, Point][] = [];
  for (const y of spec.hlines ?? [])
    lines.push([
      [x0, y],
      [x1, y],
    ]);
  for (const x of spec.vlines ?? [])
    lines.push([
      [x, y0],
      [x, y1],
    ]);
  if (spec.grid) {
    for (const y of steps(spec.ys, spec.ystep))
      lines.push([
        [x0, y],
        [x1, y],
      ]);
    for (const x of steps(spec.xs, spec.xstep))
      lines.push([
        [x, y0],
        [x, y1],
      ]);
  }
  const dash = spec.grid ? "" : ' stroke-dasharray="3 4"';
  return lines.map(
    ([from, to]) =>
      `<path d="M${place(from).join(" ")}L${place(to).join(" ")}" opacity=".35"${dash}/>`,
  );
}

function ticks(spec: PlotSpec, place: Place): string[] {
  const [x0] = spec.xs;
  const [y0] = spec.ys;
  const tickX = (x: number) => tick(place([x, y0]), "x");
  const tickY = (y: number) => tick(place([x0, y]), "y");
  return [
    ...steps(spec.xs, spec.xstep).map(tickX),
    ...steps(spec.ys, spec.ystep).map(tickY),
    ...Object.entries(spec.xticks ?? {}).map(([x, name]) => {
      const [left, bottom] = place([Number(x), y0]);
      return tickX(Number(x)) + text([left, bottom + 20], name, "middle");
    }),
    ...Object.entries(spec.yticks ?? {}).map(([y, name]) => {
      const [left, middle] = place([x0, Number(y)]);
      return tickY(Number(y)) + text([left - 9, middle + 5], name, "end");
    }),
  ];
}

function steps([from, to]: Point, step: number | undefined): number[] {
  if (!step) return [];
  const count = Math.floor((to - from) / step + 1e-9);
  return Array.from({ length: count }, (_, index) => from + (index + 1) * step);
}

const tick = ([x, y]: Point, axis: "x" | "y") =>
  `<path d="M${x} ${y}${axis === "x" ? "v-5" : "h5"}"/>`;

function drawCurve(curve: Curve, place: Place): string {
  const points = curve.points.map(place);
  const path = curve.smooth ? smoothPath(points) : `M${points.map((p) => p.join(" ")).join("L")}`;
  const dash = curve.dashed ? ' stroke-dasharray="6 5"' : "";
  return `<path class="curve" d="${path}" stroke-width="2"${dash}/>`;
}

/** A Catmull-Rom spline through the points, as cubic Bézier segments. */
function smoothPath(points: Point[]): string {
  const at = (index: number) => points[Math.max(0, Math.min(points.length - 1, index))]!;
  const segments = points.slice(1).map((end, index) => {
    const [before, start, after] = [at(index - 1), at(index), at(index + 2)];
    const leave = control(start, before, end);
    const arrive = control(end, after, start);
    return `C${leave.join(" ")} ${arrive.join(" ")} ${end.join(" ")}`;
  });
  return `M${at(0).join(" ")}${segments.join("")}`;
}

const control = (point: Point, behind: Point, ahead: Point): Point => [
  round(point[0] + (ahead[0] - behind[0]) / 6),
  round(point[1] + (ahead[1] - behind[1]) / 6),
];

const circle = ([x, y]: Point) => `<circle cx="${x}" cy="${y}" r="3.5" fill="currentColor"/>`;

function text([x, y]: Point, content: string, anchor: Label["anchor"] = "start"): string {
  return `<text x="${x}" y="${y}" text-anchor="${anchor}">${letter(escapeText(content))}</text>`;
}

const round = (value: number) => Math.round(value * 10) / 10;
