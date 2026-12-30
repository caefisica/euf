import type { JSX } from "@solidjs/web";

import styles from "./columns.module.css";

type ColumnsProps = {
  /** The width of the first column. The second takes the rest. */
  first: string;
  class?: string;
  children: JSX.Element;
};

/** Two things to read side by side, or one under the other on a narrow screen. */
export function Columns(props: ColumnsProps) {
  return (
    <div class={[styles.columns, props.class]} style={{ "--_first": props.first }}>
      {props.children}
    </div>
  );
}
