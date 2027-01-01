import { For } from "solid-js";

import { Content } from "../ui/content.tsx";
import styles from "./printed-copy.module.css";

/** The typed rows of a sheet on paper, each as the HTML of its formula. */
export function PrintedCopy(props: { formulas: string[] }) {
  return (
    <div class={styles.copy}>
      <For each={props.formulas}>
        {(formula) => (
          <div data-block="">
            <Content html={formula} />
          </div>
        )}
      </For>
    </div>
  );
}
