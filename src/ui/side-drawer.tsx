import { LinkButton } from "@risinghq/ui/solid/button";
import { Icon, type IconNode } from "@risinghq/ui/solid/icon";
import { Drawer, DrawerClose } from "@risinghq/ui/solid/overlay";
import type { JSX } from "@solidjs/web";
import { type ComponentProps, createSignal, Loading, Show } from "solid-js";
import x from "tabler:x";

import { ActionIcon } from "./action-icon.tsx";
import { onCloseRequest } from "./close-request.ts";
import { createRoomy } from "./roomy.ts";
import styles from "./side-drawer.module.css";

type SideDrawerProps = {
  /** Only for a panel that something else also closes. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** The side it floats at. On a phone it comes from the bottom. */
  side?: "start" | "end";
  /** The label of the button that opens it, and the picture before it. */
  trigger: string;
  icon: IconNode;
  title: string;
  /** The page that shows the same text by itself, if there is one. */
  href?: ComponentProps<typeof LinkButton>["href"];
  /** What else can be done from the foot of the panel. */
  actions?: JSX.Element;
  children: JSX.Element;
};

/** The drawer scrolls whatever takes the focus into view. For the scrolling text
    itself, that moves it 16 px down and cuts its first line. */
function keepPlaceOnFocus(text: HTMLElement) {
  text.addEventListener("focusin", (event) => {
    if (event.target === text) event.stopPropagation();
  });
}

/** A button that opens a card to read beside the question, which stays in use. */
export function SideDrawer(props: SideDrawerProps) {
  const roomy = createRoomy();
  const [open, setOpen] = createSignal(() => props.open ?? false);
  const change = (next: boolean) => {
    setOpen(next);
    props.onOpenChange?.(next);
  };
  onCloseRequest(open, () => change(false));

  return (
    <Drawer
      side={roomy() ? (props.side ?? "end") : "bottom"}
      open={open()}
      onOpenChange={change}
      modal={false}
      trigger={
        <>
          <ActionIcon icon={props.icon} />
          {props.trigger}
        </>
      }
      title={props.title}
      actions={
        props.href || props.actions ? (
          <>
            <Show when={props.href}>
              {(href) => (
                <LinkButton variant="ghost" href={href()}>
                  Abrir en su página
                </LinkButton>
              )}
            </Show>
            {props.actions}
          </>
        ) : undefined
      }
    >
      {/* It takes the focus, so the keys scroll it. A long formula inside can take
          it too, and the panel would open scrolled down to the first one. */}
      <div
        ref={keepPlaceOnFocus}
        class={styles.scroll}
        role="group"
        aria-label={props.title}
        tabindex="0"
      >
        <Loading>{props.children}</Loading>
      </div>
      {/* It comes after the text, so the text takes the focus. */}
      <DrawerClose class={styles.close} aria-label="Cerrar">
        <Icon icon={x} />
      </DrawerClose>
    </Drawer>
  );
}
