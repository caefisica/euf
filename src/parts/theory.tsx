import { createMemo, For, Show } from "solid-js";
import { SHEETS } from "virtual:theory";

import type { Topic } from "../content/areas.ts";
import { paths } from "../router.ts";
import { Content } from "./content.tsx";
import { Section } from "./section.tsx";
import { SideDrawer } from "./side-drawer.tsx";
import styles from "./theory.module.css";

/** What to know about a topic, and the notes that go further. */
export function Theory(props: { topic: Topic }) {
  const sheet = createMemo(() => SHEETS[props.topic.id]!());
  return (
    <div class={styles.theory}>
      <Content html={sheet().html} />
      <Show when={sheet().notes.length}>
        <Section title="Para profundizar" size="small">
          <ul class={styles.notes}>
            <For each={sheet().notes}>
              {(note) => (
                <li>
                  <a href={note.href}>{note.title}</a>
                </li>
              )}
            </For>
          </ul>
        </Section>
      </Show>
    </div>
  );
}

/** The theory of a topic beside a question. */
export function TheoryDrawer(props: { topic: Topic }) {
  return (
    <SideDrawer
      trigger={props.topic.name}
      title={props.topic.name}
      href={paths.teoria(props.topic.id)}
    >
      <Theory topic={props.topic} />
    </SideDrawer>
  );
}
