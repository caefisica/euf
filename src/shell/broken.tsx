import { Button } from "@risinghq/ui/solid/button";
import { EmptyState } from "@risinghq/ui/solid/elements";
import { onSettled } from "solid-js";

/** Shown in place of the app when something it needs did not load. */
export function Broken(props: { error: unknown }) {
  onSettled(() => console.error(props.error));
  return (
    <main class="ui-page">
      <EmptyState
        title="No se pudo abrir la página"
        description="Tu progreso está guardado en este dispositivo. Revisa la conexión y vuelve a intentarlo."
        actions={<Button onClick={() => location.reload()}>Volver a intentar</Button>}
      />
    </main>
  );
}
