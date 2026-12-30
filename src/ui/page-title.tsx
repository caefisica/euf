import { createEffect } from "solid-js";

/**
 * Names the browser's tab. A `<title>` element would not: the browser reads the
 * first one it finds, which is always the one in `index.html`.
 */
export function PageTitle(props: { children: string }) {
  createEffect(
    () => props.children,
    (title) => {
      document.title = title;
    },
  );
  return null;
}
