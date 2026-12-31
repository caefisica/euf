import { LinkButton } from "@risinghq/ui/solid/button";
import { useLocation } from "@solidjs/router";
import { Show } from "solid-js";

import { hasMoved, NEW_HOST, newAddress } from "./moved.ts";
import { paths } from "../router.ts";
import { accountEmail } from "../store/sync.ts";
import styles from "./moved-notice.module.css";

/** At the address that the site left, says where it is now and how to take the progress there. */
export function MovedNotice() {
  const location = useLocation();
  return (
    <Show when={hasMoved}>
      <aside class={["ui-page", styles.notice]} aria-label="Nueva dirección">
        <p class={styles.text}>
          <strong>Ahora estamos en {NEW_HOST}.</strong>{" "}
          {accountEmail()
            ? "Entra allí con la misma cuenta y tendrás tus respuestas. Tus hojas se llevan en una copia."
            : "Para llevar tu progreso, entra aquí y allí con la misma cuenta, o lleva una copia."}
        </p>
        <div class={styles.links}>
          <LinkButton href={paths.cuenta()}>Llevar mi progreso</LinkButton>
          <LinkButton variant="primary" href={newAddress(location.pathname)}>
            Ir al sitio nuevo
          </LinkButton>
        </div>
      </aside>
    </Show>
  );
}
