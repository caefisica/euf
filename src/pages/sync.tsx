import "./listing.css";
import "./sync.css";
import { Button } from "@risinghq/ui/solid/button";
import { TextField } from "@risinghq/ui/solid/field";
import { useLocation } from "@solidjs/router";
import { createSignal, Show } from "solid-js";

import { QUESTIONS } from "../content/papers.ts";
import { QrCode } from "../parts/qr-code.tsx";
import { PaperSpectrum } from "../parts/spectrum.tsx";
import { paths } from "../router.ts";
import {
  createPairing,
  joinPairing,
  leavePairing,
  pairingCode,
  syncState,
  type JoinResult,
  type SyncFailure,
} from "../store/sync.ts";
import { parseCode } from "../sync/code.ts";

/** One code joins the devices. The spectrum fills as their answers arrive. */
export default function SyncPage() {
  const location = useLocation();
  /** The code of the link that opened the page, from another device's QR code. */
  const linked = () => location.hash.slice(1);
  const title = () =>
    pairingCode() ?? (linked() ? "Une este dispositivo" : "Sigue en otro dispositivo");

  // The buttons go away when they are pressed, so the focus goes to the title.
  const [heading, setHeading] = createSignal<HTMLElement>();
  const readTitle = () => heading()?.focus();

  return (
    <div class="listing">
      <title>Sincronizar: EUF</title>
      <PaperSpectrum questions={QUESTIONS} />
      <header class="page">
        <h1 ref={setHeading} tabindex="-1" class="sync-title" data-code={pairingCode()}>
          {title()}
        </h1>
        <p class="sync-state" role="status">
          {stateText()}
        </p>
      </header>
      <Show
        when={pairingCode()}
        fallback={
          <section class="page sync-start">
            <Show when={!linked()}>
              <Button
                variant="primary"
                size="lg"
                onClick={() => {
                  createPairing();
                  readTitle();
                }}
              >
                Crear un código
              </Button>
            </Show>
            <JoinForm linked={linked()} onJoined={readTitle} />
          </section>
        }
      >
        {(code) => (
          <Pairing
            code={code()}
            linked={linked()}
            onLeave={() => {
              leavePairing();
              readTitle();
            }}
          />
        )}
      </Show>
    </div>
  );
}

function JoinForm(props: { linked: string; onJoined: () => void }) {
  const [typed, setTyped] = createSignal(() => props.linked);
  const [result, setResult] = createSignal<JoinResult>("joined");
  let joining = false;

  const join = async (event: SubmitEvent) => {
    event.preventDefault();
    if (joining) return;

    joining = true;
    const answer = await joinPairing(typed());
    joining = false;

    setResult(answer);
    if (answer === "joined") props.onJoined();
  };

  return (
    <form class="form-row sync-join" onSubmit={join} novalidate>
      <TextField
        label={props.linked ? "Código del otro dispositivo" : "¿Ya tienes uno?"}
        placeholder="XXXX-XXXX-XXXX"
        autocomplete="off"
        autocapitalize="characters"
        spellcheck={false}
        value={typed()}
        onValueChange={setTyped}
        error={JOIN_ERRORS[result()]}
      />
      <Button type="submit" size="lg" variant={props.linked ? "primary" : "secondary"}>
        Unir
      </Button>
    </form>
  );
}

function Pairing(props: { code: string; linked: string; onLeave: () => void }) {
  const address = window.location.host + String(paths.sincronizar());
  const link = () => `${window.location.protocol}//${address}#${props.code}`;
  const otherLinked = () => {
    const code = parseCode(props.linked);
    return code !== undefined && code !== parseCode(props.code);
  };

  return (
    <section class="page sync-pairing">
      <QrCode text={link()} label="Código QR para unir otro dispositivo" />
      <div class="sync-steps">
        <Show when={otherLinked()}>
          <p>
            Este dispositivo ya usa otro código. Para usar el del enlace, primero deja de
            sincronizar.
          </p>
        </Show>
        <p class="sync-how">
          Escanéalo con el otro dispositivo, o abre <strong>{address}</strong> y escribe el código.
        </p>
        <p>Guárdalo: no hay cuenta para recuperarlo, y quien lo tenga ve tus respuestas.</p>
        <div class="sync-actions">
          <CopyButton text={link()} />
          <Button size="lg" variant="ghost" onClick={props.onLeave}>
            Dejar de sincronizar
          </Button>
        </div>
      </div>
    </section>
  );
}

function CopyButton(props: { text: string }) {
  const [label, setLabel] = createSignal("Copiar enlace");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(props.text);
      setLabel("Enlace copiado");
    } catch {
      setLabel("No se pudo copiar");
    }
  };
  return (
    <Button size="lg" onClick={copy}>
      <span aria-live="polite">{label()}</span>
    </Button>
  );
}

function stateText(): string {
  const state = syncState();
  switch (state.kind) {
    case "off":
      return "Un código une tus dispositivos. Lo que respondes en uno aparece en todos, sin crear una cuenta.";
    case "syncing":
      return "Sincronizando…";
    case "synced":
      return "Al día. Lo que respondas aquí aparece en tus otros dispositivos.";
    case "offline":
      return "Sin conexión. Se pondrá al día cuando vuelva.";
    case "failed":
      return FAILURES[state.reason];
  }
}

const FAILURES: Record<SyncFailure, string> = {
  full: "Este código ya no admite más respuestas. Las nuevas se quedan en este dispositivo.",
  busy: "Hay demasiados pedidos desde esta red. Vuelve a abrir la página en unos minutos.",
  storage: "Este dispositivo no tiene espacio para guardar tu progreso.",
  unavailable: "No se pudo sincronizar. Vuelve a abrir la página en unos minutos.",
};

const JOIN_ERRORS: Record<JoinResult, string | undefined> = {
  joined: undefined,
  invalid: "El código tiene 12 letras y números. Revisa que no falte ninguno.",
  unknown: "Ningún dispositivo usa este código. Revísalo en el otro.",
  offline: "No hay conexión. Inténtalo de nuevo cuando vuelva.",
  failed: "No se pudo unir. Inténtalo de nuevo en unos minutos.",
};
