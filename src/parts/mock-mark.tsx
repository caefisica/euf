import { Button } from "@risinghq/ui/solid/button";

import type { QuestionSummary } from "../content/types.ts";
import { isMarked, type MockRun } from "../practice/mock.ts";
import { toggleMockMark } from "../store/mocks.ts";
import styles from "./mock-mark.module.css";

/** Marks a question of a mock exam to come back to, even once it is answered. */
export function MockMark(props: { question: QuestionSummary; run: MockRun }) {
  const marked = () => isMarked(props.question, props.run);
  return (
    <Button
      type="button"
      variant="ghost"
      class={styles.mark}
      aria-pressed={marked() ? "true" : "false"}
      onClick={() => toggleMockMark(props.question.paper, props.question.id)}
    >
      Volver después
    </Button>
  );
}
