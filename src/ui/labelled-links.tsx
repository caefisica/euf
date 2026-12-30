import type { JSX } from "@solidjs/web";
import { For, Show } from "solid-js";

import styles from "./labelled-links.module.css";

type LabelledLinksProps = {
  label: string;
  links: { href: JSX.IntrinsicElements["a"]["href"]; text: string }[];
};

/** A few links in a line after what they have in common, or nothing without any. */
export function LabelledLinks(props: LabelledLinksProps) {
  return (
    <Show when={props.links.length}>
      <div class={styles.line}>
        <span>{props.label}:</span>
        <For each={props.links}>{(link) => <a href={link.href}>{link.text}</a>}</For>
      </div>
    </Show>
  );
}
