import type { JSX } from "@solidjs/web";

import { pageTitle } from "../content/titles.ts";
import styles from "./centered-layout.module.css";
import { WholeSpectrum } from "../spectrum/live-spectrum.tsx";
import { PageTitle } from "../ui/page-title.tsx";

type CenteredLayoutProps = {
  /** The name of the page, in the browser's tab and over what it holds. */
  title: string;
  /** Receives the title, for a page that moves the focus to it. */
  titleRef?: (title: HTMLElement) => void;
  children: JSX.Element;
};

/** A page with one small thing to do, in the middle of the screen. */
export function CenteredLayout(props: CenteredLayoutProps) {
  return (
    <div class={styles.layout}>
      <PageTitle>{pageTitle(props.title)}</PageTitle>
      <div class={styles.column}>
        <WholeSpectrum class={styles.light} most={8} />
        <h1 ref={(title) => props.titleRef?.(title)} tabindex="-1" class={styles.title}>
          {props.title}
        </h1>
        {props.children}
      </div>
    </div>
  );
}
