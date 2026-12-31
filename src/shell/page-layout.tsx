import type { JSX } from "@solidjs/web";

import { pageTitle } from "../content/titles.ts";
import styles from "./page-layout.module.css";
import { PageTitle } from "../ui/page-title.tsx";

type PageLayoutProps = {
  /** The name of the page in the browser's tab. */
  title: string;
  /** What the page starts with: its name and the ways on. */
  head: JSX.Element;
  /** The spectrum under the head, of what the page is about. */
  light: JSX.Element;
  children?: JSX.Element;
};

export function PageLayout(props: PageLayoutProps) {
  return (
    <div class={styles.layout}>
      <PageTitle>{pageTitle(props.title)}</PageTitle>
      {props.head}
      <div class="ui-page">
        <div class={styles.light}>{props.light}</div>
      </div>
      {props.children}
    </div>
  );
}
