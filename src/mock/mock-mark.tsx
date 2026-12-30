import { Button } from "@risinghq/ui/solid/button";
import flag from "tabler:flag";

import type { QuestionSummary } from "../content/types.ts";
import { isMarked, type MockRun } from "../practice/mock.ts";
import { toggleMockMark } from "../store/mocks.ts";
import { ActionIcon } from "../ui/action-icon.tsx";

/** Marks a question of a mock exam to come back to, even once it is answered. */
export function MockMark(props: { question: QuestionSummary; run: MockRun }) {
  const marked = () => isMarked(props.question, props.run);
  return (
    <Button
      type="button"
      aria-pressed={marked() ? "true" : "false"}
      onClick={() => toggleMockMark(props.question.paper, props.question.id)}
    >
      <ActionIcon icon={flag} />
      Marcar
    </Button>
  );
}
