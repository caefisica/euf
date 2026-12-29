import { LinkButton } from "@risinghq/ui/solid/button";
import { Show } from "solid-js";

import { ButtonStack } from "../parts/button-stack.tsx";
import { CenteredLayout } from "../parts/centered-layout.tsx";
import { CenteredText } from "../parts/centered-text.tsx";
import { WholeSpectrum } from "../parts/live-spectrum.tsx";
import { daysUntil } from "../practice/days.ts";
import { dueReviews, firstReviewAt, practiceHref } from "../practice/links.ts";
import { paths } from "../router.ts";

const isDone = () => !dueReviews() && firstReviewAt() !== undefined;

/** Where the reviews start, and where they end once none is due. */
export default function ReviewPage() {
  return (
    <CenteredLayout title={isDone() ? "Estás al día" : "Repaso"} light={<WholeSpectrum />}>
      <CenteredText>{stateText()}</CenteredText>
      <ButtonStack>
        <Show
          when={dueReviews()}
          fallback={
            <LinkButton variant="primary" href={practiceHref("practica")}>
              {isDone() ? "Seguir practicando" : "Practicar"}
            </LinkButton>
          }
        >
          <LinkButton variant="primary" href={practiceHref("repaso")}>
            Empezar
          </LinkButton>
        </Show>
        <LinkButton href={paths()}>Ir al inicio</LinkButton>
      </ButtonStack>
    </CenteredLayout>
  );
}

function stateText(): string {
  const due = dueReviews();
  if (due) return due === 1 ? "Te toca 1 pregunta." : `Te tocan ${due} preguntas.`;

  const next = firstReviewAt();
  return next
    ? `Tu próximo repaso toca ${daysUntil(next, Date.now())}.`
    : "Las preguntas que respondas vuelven aquí a los días.";
}
