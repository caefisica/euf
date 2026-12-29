import { LinkButton } from "@risinghq/ui/solid/button";
import type { IconNode } from "@risinghq/ui/solid/icon";
import { Drawer, DrawerClose } from "@risinghq/ui/solid/overlay";
import type { JSX } from "@solidjs/web";
import { type ComponentProps, Loading, Show } from "solid-js";

import { ActionIcon } from "./action-icon.tsx";
import styles from "./side-drawer.module.css";

type SideDrawerProps = Pick<ComponentProps<typeof Drawer>, "open" | "onOpenChange"> & {
  /** The edge it comes from. */
  side?: "start" | "end";
  /** The label of the button that opens it, and the picture before it. */
  trigger: string;
  icon: IconNode;
  title: string;
  /** The page that shows the same text by itself, if there is one. */
  href?: ComponentProps<typeof LinkButton>["href"];
  children: JSX.Element;
};

/** A button that opens something to read beside the page, which stays in use. */
export function SideDrawer(props: SideDrawerProps) {
  return (
    <Drawer
      side={props.side ?? "end"}
      open={props.open}
      onOpenChange={props.onOpenChange}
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
        </>
      }
    >
      <div class={styles.scroll}>
        <Loading>{props.children}</Loading>
      </div>
    </Drawer>
  );
}
