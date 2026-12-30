import { LinkButton } from "@risinghq/ui/solid/button";
import type { IconNode } from "@risinghq/ui/solid/icon";
import { Drawer, DrawerClose } from "@risinghq/ui/solid/overlay";
import type { JSX } from "@solidjs/web";
import { type ComponentProps, createSignal, Loading, Show } from "solid-js";

import { ActionIcon } from "./action-icon.tsx";
import { onCloseRequest } from "./close-request.ts";
import styles from "./side-drawer.module.css";

type SideDrawerProps = {
  /** Only for a panel that something else also closes. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** The edge it comes from. */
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

/** A button that opens something to read beside the page, which stays in use. */
export function SideDrawer(props: SideDrawerProps) {
  const [open, setOpen] = createSignal(() => props.open ?? false);
  const change = (next: boolean) => {
    setOpen(next);
    props.onOpenChange?.(next);
  };
  onCloseRequest(open, () => change(false));

  return (
    <Drawer
      side={props.side ?? "end"}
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
        <>
          <Show when={props.href}>
            {(href) => (
              <LinkButton variant="ghost" href={href()}>
                Abrir en su página
              </LinkButton>
            )}
          </Show>
          <DrawerClose>Cerrar</DrawerClose>
          {props.actions}
        </>
      }
    >
      <div class={styles.scroll}>
        <Loading>{props.children}</Loading>
      </div>
    </Drawer>
  );
}
