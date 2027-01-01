import { For } from "solid-js";

import type { Path } from "../ink/ink-line.ts";
import styles from "./row-drawing.module.css";
import type { WrittenRow } from "./written-rows.ts";

/** A row as it was written, in the colour of the text around it. */
export function RowDrawing(props: { row: WrittenRow }) {
  const paths = () => props.row.lines.flatMap((line) => line.paths);
  const box = () => `${props.row.left} ${props.row.top} ${props.row.width} ${props.row.height}`;
  return (
    <svg class={styles.drawing} viewBox={box()} role="img" aria-label="Como lo escribiste">
      <For each={paths()}>{(path) => <path d={shapeOf(path)} stroke-width={path.width} />}</For>
    </svg>
  );
}

const shapeOf = ({ places }: Path): string => `M${places.map(([x, y]) => `${x} ${y}`).join("L")}`;
