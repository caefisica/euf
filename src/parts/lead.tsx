import type { JSX } from "@solidjs/web";
import { Show } from "solid-js";

import styles from "./lead.module.css";

type LeadProps = {
  title: JSX.Element;
  /** The end of the title, on its own line and quieter. */
  rest?: JSX.Element;
  /** What the page belongs to, over the title. */
  above?: { name: string; href: JSX.IntrinsicElements["a"]["href"] };
  /** The home page has the largest title. */
  size?: "display";
  /** Receives the title, for a page that moves the focus to it. */
  titleRef?: (title: HTMLElement) => void;
  class?: string;
  /** Paragraphs. */
  children?: JSX.Element;
};

/** What a page starts with: its title and a few words about it. */
export function Lead(props: LeadProps) {
  return (
    <header class={["page", styles.lead, props.class]} data-size={props.size}>
      <Show when={props.above}>
        {(above) => (
          <a class={styles.above} href={above().href}>
            {above().name}
          </a>
        )}
      </Show>
      <h1
        ref={(title) => props.titleRef?.(title)}
        tabindex={props.titleRef ? "-1" : undefined}
        class={styles.title}
      >
        {props.title}{" "}
        <Show when={props.rest}>{(rest) => <span class={styles.rest}>{rest()}</span>}</Show>
      </h1>
      {props.children}
    </header>
  );
}
