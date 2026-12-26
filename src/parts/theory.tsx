import "./theory.css";
import { LinkButton } from "@risinghq/ui/solid/button";
import { Drawer, DrawerClose } from "@risinghq/ui/solid/overlay";
import { createMemo, For, Loading, Show } from "solid-js";
import { SHEETS } from "virtual:theory";

import type { Topic } from "../content/areas.ts";
import { paths } from "../router.ts";
import { Content } from "./content.tsx";

/** What to know about a topic, and the notes that go further. */
export function Theory(props: { topic: Topic }) {
  const sheet = createMemo(() => SHEETS[props.topic.id]!());
  return (
    <div class="theory">
      <Content html={sheet().html} />
      <Show when={sheet().notes.length}>
        <h2>Para profundizar</h2>
        <ul>
          <For each={sheet().notes}>
            {(note) => (
              <li>
                <a href={note.href}>{note.title}</a>
              </li>
            )}
          </For>
        </ul>
      </Show>
    </div>
  );
}

/** A button that opens the theory beside the page, which stays in use. */
export function TheoryDrawer(props: { topic: Topic }) {
  return (
    <Drawer
      side="end"
      modal={false}
      variant="ghost"
      trigger={props.topic.name}
      title={props.topic.name}
      actions={
        <>
          <LinkButton variant="ghost" href={paths.teoria(props.topic.id)}>
            Abrir en su página
          </LinkButton>
          <DrawerClose>Cerrar</DrawerClose>
        </>
      }
    >
      <div class="theory-scroll">
        <Loading>
          <Theory topic={props.topic} />
        </Loading>
      </div>
    </Drawer>
  );
}
