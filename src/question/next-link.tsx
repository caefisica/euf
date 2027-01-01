import { LinkButton } from "@risinghq/ui/solid/button";
import { createEffect, createSignal } from "solid-js";

import { onPageKey } from "../ui/shortcuts.ts";

type NextLinkProps = {
  href: string;
  /** Whether it takes the place of a button just pressed, and so its focus: Enter then goes on. */
  replacesButton: boolean;
};

/** Goes to the next question. So does the right arrow. */
export function NextLink(props: NextLinkProps) {
  const [link, setLink] = createSignal<HTMLAnchorElement>();
  createEffect(
    () => (props.replacesButton ? link() : undefined),
    (element) => element?.focus({ preventScroll: true }),
  );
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
