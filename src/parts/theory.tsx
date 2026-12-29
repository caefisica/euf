import { BookOpen } from "lucide";
import { createMemo, For, Show } from "solid-js";
import { SHEETS } from "virtual:theory";

import type { Topic } from "../content/areas.ts";
import type { PageLink } from "../content/types.ts";
import { paths } from "../router.ts";
import { Content } from "./content.tsx";
import { Section } from "./section.tsx";
import { SideDrawer } from "./side-drawer.tsx";
import styles from "./theory.module.css";

/** What to know about a topic, and the pages that go further. */
export function Theory(props: { topic: Topic }) {
  const sheet = createMemo(() => SHEETS[props.topic.id]!());
  return (
    <div class={styles.theory}>
      <Content html={sheet().html} />
      <FurtherLinks title="Para profundizar" links={sheet().notes} />
      <FurtherLinks title="Demostrado en Lean" links={sheet().proofs} />
    </div>
  );
}

/** A titled list of links, or nothing when there are none. */
function FurtherLinks(props: { title: string; links: PageLink[] }) {
  return (
    <Show when={props.links.length}>
      <Section title={props.title} size="small">
        <ul class={styles.links}>
          <For each={props.links}>
            {(link) => (
              <li>
                <a href={link.href}>{link.title}</a>
              </li>
            )}
          </For>
        </ul>
      </Section>
    </Show>
  );
}

/** The theory of a question's topics beside it. Several topics each get a title. */
export function TheoryDrawer(props: { topics: Topic[] }) {
  const only = () => (props.topics.length === 1 ? props.topics[0] : undefined);
  const page = () => {
    const topic = only();
    return topic && paths.teoria(topic.id);
  };
  return (
    <SideDrawer icon={BookOpen} trigger="Teoría" title={only()?.name ?? "Teoría"} href={page()}>
      <Show
        when={only()}
        fallback={
          <div class={styles.topics}>
            <For each={props.topics}>
              {(topic) => (
                <Section title={topic.name} size="medium">
                  <Theory topic={topic} />
                </Section>
              )}
            </For>
          </div>
        }
      >
        {(topic) => <Theory topic={topic()} />}
      </Show>
    </SideDrawer>
  );
}
