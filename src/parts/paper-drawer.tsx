import { List } from "lucide";
import { createSignal } from "solid-js";

import { paperById } from "../content/papers.ts";
import type { QuestionSummary } from "../content/types.ts";
import { paths } from "../router.ts";
import { QuestionList } from "./question-list.tsx";
import { SideDrawer } from "./side-drawer.tsx";

/** Where a question is in its paper. It opens the others, to go to any of them. */
export function PaperDrawer(props: { question: QuestionSummary }) {
  const [open, setOpen] = createSignal(false);
  return (
    <SideDrawer
      side="start"
      icon={List}
      open={open()}
      onOpenChange={setOpen}
      trigger={`${props.question.paper} · ${props.question.label}`}
      title={`Prueba ${props.question.paper}`}
      href={paths.pruebas(props.question.paper)}
    >
      <QuestionList
        questions={paperById(props.question.paper)!.questions}
        current={props.question.id}
        onChoose={() => setOpen(false)}
      />
    </SideDrawer>
  );
}
