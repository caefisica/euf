import { For, Show } from "solid-js";

import type { Topic } from "../content/areas.ts";
import { QUESTIONS } from "../content/papers.ts";
import { tally } from "../practice/progress.ts";
import { paths } from "../router.ts";
import { latest } from "../store/attempts.ts";
import { Spectrum } from "./spectrum.tsx";
import styles from "./topic-list.module.css";

export function TopicList(props: { topics: Topic[]; class?: string }) {
  return (
    <ul class={[styles.topics, props.class]}>
      <For each={props.topics}>{(topic) => <TopicRow topic={topic} />}</For>
    </ul>
  );
}

/** A topic with the lines of its questions. Its page has the theory too. */
function TopicRow(props: { topic: Topic }) {
  const questions = () => QUESTIONS.filter((question) => question.topics.includes(props.topic.id));
  return (
    <li>
      <a class={styles.topic} href={paths.teoria(props.topic.id)}>
        <span class={styles.name}>{props.topic.name}</span>
        <Show when={questions().length} fallback={<span class={styles.count}>Teoría</span>}>
          <Spectrum class={styles.light} area={props.topic.area.id} questions={questions()} />
          <span class={styles.count}>
            {tally(questions(), latest()).right} de {questions().length}
          </span>
        </Show>
      </a>
    </li>
  );
}
