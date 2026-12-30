import { Button } from "@risinghq/ui/solid/button";
import { useNavigate } from "@solidjs/router";

import { AREA_IDS } from "../content/areas.ts";
import type { Paper } from "../content/types.ts";
import { mockHref } from "../navigation/addresses.ts";
import { PageLayout } from "../shell/page-layout.tsx";
import { Spectrum } from "../spectrum/spectrum.tsx";
import { startMock } from "../store/mocks.ts";
import { Actions } from "../ui/actions.tsx";
import { Lead } from "../ui/lead.tsx";

/** The rules of a mock exam, before its first run. */
export function MockStart(props: { paper: Paper }) {
  const navigate = useNavigate();
  const start = () => {
    startMock(props.paper.id);
    navigate(mockHref(props.paper.id, { number: 1 }));
  };

  return (
    <PageLayout
      title={`Simulacro ${props.paper.id}`}
      head={
        <Lead title={`Simulacro ${props.paper.id}`}>
          <p>
            40 preguntas en 4 horas, unos 6 minutos por pregunta. Sin pistas, teoría ni calculadora.
          </p>
          <p>
            Salta las que te tomen mucho tiempo y vuelve a ellas al final. El reloj sigue aunque
            cierres la página. Al acabar el tiempo se entrega solo.
          </p>
          <Actions>
            <Button variant="primary" onClick={start}>
              Empezar
            </Button>
          </Actions>
        </Lead>
      }
      light={<Spectrum areas={AREA_IDS} questions={props.paper.questions} />}
    />
  );
}
