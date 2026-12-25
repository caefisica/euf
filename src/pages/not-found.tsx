import { LinkButton } from "@risinghq/ui/solid/button";
import { EmptyState } from "@risinghq/ui/solid/elements";

import { paths } from "../router.ts";

export default function NotFound() {
  return (
    <div class="page">
      <EmptyState
        title="Esta página no existe"
        description="La dirección puede estar mal escrita."
        actions={<LinkButton href={paths()}>Ir al inicio</LinkButton>}
      />
    </div>
  );
}
