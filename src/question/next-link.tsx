import { LinkButton } from "@risinghq/ui/solid/button";
import { createEffect, createSignal } from "solid-js";

import { onPageKey } from "../ui/shortcuts.ts";

/** Takes the focus from the button it replaces, so Enter goes on. So does the right arrow. */
export function NextLink(props: { href: string }) {
  const [link, setLink] = createSignal<HTMLAnchorElement>();
  createEffect(link, (element) => element?.focus({ preventScroll: true }));
  onPageKey((event) => {
    // Anywhere else the arrow may be scrolling a long formula.
    const isFree = event.target === document.body || event.target === link();
    if (event.key === "ArrowRight" && isFree) link()?.click();
  });
  return (
    <LinkButton ref={setLink} size="lg" variant="primary" href={props.href}>
      Siguiente
    </LinkButton>
  );
}
