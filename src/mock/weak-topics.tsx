import { For } from "solid-js";

import { topicSeries } from "../navigation/addresses.ts";
import { practiceHref } from "../navigation/next.ts";
import type { TopicScore } from "../practice/progress.ts";
import { paths } from "../router.ts";
import styles from "./weak-topics.module.css";

/** Topics to work on, with how each one goes. Each opens practice on that topic only. */
export function WeakTopics(props: { scores: TopicScore[] }) {
  return (
    <ul class={styles.list}>
      <For each={props.scores}>
        {({ topic, right, answered }) => (
          <li>
            <a
              class={styles.topic}
              data-area={topic.area.id}
              href={practiceHref(topicSeries(topic)) ?? String(paths.teoria(topic.id))}
            >
              <span class={styles.mark} />
              <span>{topic.name}</span>
              <span class={styles.score}>
                {right} de {answered} bien
              </span>
            </a>
          </li>
        )}
      </For>
    </ul>
  );
}
