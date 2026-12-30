import { LinkButton } from "@risinghq/ui/solid/button";

import { QUESTIONS } from "../content/papers.ts";
import { practiceHref } from "../navigation/next.ts";
import { paths } from "../router.ts";
import { Actions } from "../ui/actions.tsx";
import { Lead } from "../ui/lead.tsx";

/** What the site has, for someone who has answered nothing yet. */
export function Welcome() {
  return (
    <Lead size="display" title={`${QUESTIONS.length} preguntas del EUF`}>
      <p>Con pistas y solución paso a paso</p>
      <Actions size="display">
        <LinkButton variant="primary" href={practiceHref("practica")}>
          Practicar
        </LinkButton>
        <LinkButton href={paths.examen()}>Cómo es el examen</LinkButton>
      </Actions>
    </Lead>
  );
}
