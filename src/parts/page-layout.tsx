import type { JSX } from "@solidjs/web";

import { pageTitle } from "../content/titles.ts";
import styles from "./page-layout.module.css";
import { PageTitle } from "./page-title.tsx";

type PageLayoutProps = {
  /** The name of the page in the browser's tab. */
  title: string;
  /** The spectrum that runs across the top. */
  light: JSX.Element;
  children: JSX.Element;
};

export function PageLayout(props: PageLayoutProps) {
  return (
    <div class={styles.layout}>
      <PageTitle>{pageTitle(props.title)}</PageTitle>
      <div class={styles.light}>{props.light}</div>
      {props.children}
    </div>
  );
}
