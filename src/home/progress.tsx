import { LinkButton } from "@risinghq/ui/solid/button";
import { Show } from "solid-js";

import { QUESTIONS } from "../content/papers.ts";
import { dueReviews, practiceHref } from "../navigation/next.ts";
import { standing } from "../store/attempts.ts";
import { Actions } from "../ui/actions.tsx";
import { Lead } from "../ui/lead.tsx";

/** How far the reader is, and the way on. */
export function Progress() {
  return (
    <Lead
      size="display"
      title={`${standing().right} de ${QUESTIONS.length}`}
      rest="bien respondidas"
    >
      <Actions size="display">
        <Show when={dueReviews()}>
          {(count) => (
            <LinkButton variant="primary" href={practiceHref("repaso")}>
              {count() === 1 ? "Hacer 1 repaso" : `Hacer ${count()} repasos`}
            </LinkButton>
          )}
        </Show>
        <LinkButton variant={dueReviews() ? undefined : "primary"} href={practiceHref("practica")}>
          Practicar
        </LinkButton>
        <LinkButton href={practiceHref("otros-valores")}>Practicar con otros valores</LinkButton>
      </Actions>
    </Lead>
  );
}
