import { LinkButton } from "@risinghq/ui/solid/button";
import { Drawer, DrawerClose } from "@risinghq/ui/solid/overlay";
import type { JSX } from "@solidjs/web";
import { type ComponentProps, Loading } from "solid-js";

import styles from "./side-drawer.module.css";

type SideDrawerProps = {
  /** The label of the button that opens it. */
  trigger: string;
  title: string;
  /** The page that shows the same text by itself. */
  href: ComponentProps<typeof LinkButton>["href"];
  children: JSX.Element;
};

/** A button that opens something to read beside the page, which stays in use. */
export function SideDrawer(props: SideDrawerProps) {
  return (
    <Drawer
      side="end"
      modal={false}
      variant="ghost"
      trigger={props.trigger}
      title={props.title}
      actions={
        <>
          <LinkButton variant="ghost" href={props.href}>
            Abrir en su página
          </LinkButton>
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
