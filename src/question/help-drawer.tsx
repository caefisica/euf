import { Accordion } from "@risinghq/ui/solid/accordion";
import { Button } from "@risinghq/ui/solid/button";
import { createMemo, Loading, Show } from "solid-js";
import bulb from "tabler:bulb";

import { topicById } from "../content/areas.ts";
import type { QuestionSummary } from "../content/types.ts";
import { FormulasFrom } from "../theory/formulas.tsx";
import styles from "./help-drawer.module.css";
import { Hints } from "./hints.tsx";
import { SideDrawer } from "../ui/side-drawer.tsx";
import { TopicsTheory } from "../theory/theory.tsx";

type HelpDrawerProps = {
  question: QuestionSummary;
  /** All the hints of the question, and how many were asked for so far. */
  hints: string[];
  hintsShown: number;
  onAskHint: () => void;
};

/** What helps to solve a question: its hints one by one, its theory and the formulas. */
export function HelpDrawer(props: HelpDrawerProps) {
  const reference = createMemo(() => [
    {
      value: "teoria",
      title: "Teoría",
      content: (
        <Loading>
          <TopicsTheory topics={props.question.topics.map((id) => topicById(id)!)} />
        </Loading>
      ),
    },
    {
      value: "formulario",
      title: "Formulario de 2017-2",
      content: (
        <Loading>
          <FormulasFrom area={props.question.area} />
        </Loading>
      ),
    },
  ]);

  return (
    <SideDrawer trigger={{ label: "Ayuda", icon: bulb }} title="Ayuda">
      <div class={styles.help}>
        <Hints hints={props.hints.slice(0, props.hintsShown)} />
        <Show when={props.hintsShown < props.hints.length}>
          <Button type="button" onClick={() => props.onAskHint()}>
            {props.hintsShown ? "Ver otra pista" : "Ver una pista"}
          </Button>
        </Show>
        <div class={styles.reference}>
          <Accordion multiple items={reference()} />
        </div>
      </div>
    </SideDrawer>
  );
}
