import { createSignal } from "solid-js";
import list from "tabler:list";

import { anyPaperById } from "../content/problems.ts";
import type { QuestionSummary } from "../content/types.ts";
import { paths } from "../router.ts";
import { QuestionList } from "../papers/question-list.tsx";
import { SideDrawer } from "../ui/side-drawer.tsx";

/** Where a question is in its paper. It opens the others, to go to any of them. */
export function PaperDrawer(props: { question: QuestionSummary }) {
  const [open, setOpen] = createSignal(false);
  return (
    <SideDrawer
      side="left"
      open={open()}
      onOpenChange={setOpen}
      trigger={{ label: `${props.question.paper} · ${props.question.label}`, icon: list }}
      title={`Examen ${props.question.paper}`}
      href={paths.pruebas(props.question.paper)}
    >
      <QuestionList
        questions={anyPaperById(props.question.paper)!.questions}
        current={props.question.id}
        onChoose={() => setOpen(false)}
      />
    </SideDrawer>
  );
}
