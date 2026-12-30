import { useLocation, useNavigate } from "@solidjs/router";
import { createSignal, onSettled, Show } from "solid-js";

import { ButtonStack } from "../parts/button-stack.tsx";
import { CenteredLayout } from "../parts/centered-layout.tsx";
import { CenteredText } from "../parts/centered-text.tsx";
import { ConfirmDialog } from "../parts/confirm-dialog.tsx";
import { Failure } from "../parts/failure.tsx";
import { WholeSpectrum } from "../parts/live-spectrum.tsx";
import { ProgressCopy } from "../parts/progress-copy.tsx";
import { ProviderButton } from "../parts/provider-button.tsx";
import { paths } from "../router.ts";
import {
  accountEmail,
  deleteAccount,
  finishSignIn,
  signOut,
  startSignIn,
  syncState,
  type AccountResult,
  type SyncFailure,
} from "../store/sync.ts";

/** Signing in joins the devices. The spectrum fills as their answers arrive. */
export default function AccountPage() {
  const location = useLocation();
  const navigate = useNavigate();
  /** What the provider's page put in the address when it sent the reader back. */
  const returned = new URLSearchParams(location.search);

  const [busy, setBusy] = createSignal(returned.has("state"));
  const [failure, setFailure] = createSignal<string>();
  // The buttons go away when they are pressed, so the focus goes to the title.
  const [heading, setHeading] = createSignal<HTMLElement>();

  const run = async (action: () => Promise<AccountResult>, failures: Failures) => {
    setBusy(true);
    setFailure(undefined);
    const result = await action();
    setBusy(false);
    setFailure(result === "done" ? undefined : { ...FAILURES, ...failures }[result]);
    if (result === "done") heading()?.focus();
  };

  const enter = (provider: "google" | "github") => run(() => startSignIn(provider), SIGN_IN);

  onSettled(() => {
    if (!returned.has("state")) return;
    const wanted = { code: returned.get("code") ?? "", state: returned.get("state")! };
    navigate(paths.cuenta(), { replace: true });
    // Whoever says no at the provider's page comes back without a code.
    if (wanted.code) void run(() => finishSignIn(wanted), SIGN_IN);
    else setBusy(false);
  });

  return (
    <CenteredLayout
      title={accountEmail() ? "Tu cuenta" : "Entrar"}
      titleRef={setHeading}
      light={<WholeSpectrum />}
    >
      <Show when={accountEmail()}>
        {(email) => <CenteredText look="strong">{email()}</CenteredText>}
      </Show>
      <CenteredText role="status">
        {busy() && !accountEmail() ? "Entrando…" : stateText()}
      </CenteredText>
      <ButtonStack>
        <Show
          when={accountEmail()}
          fallback={
            <>
              <ProviderButton provider="google" disabled={busy()} onClick={() => enter("google")} />
              <ProviderButton provider="github" disabled={busy()} onClick={() => enter("github")} />
            </>
          }
        >
          <ConfirmDialog
            trigger="Salir"
            title="¿Salir de tu cuenta?"
            description="Tus respuestas y resultados quedan en tu cuenta y se quitan de este dispositivo. Tus hojas y el simulacro en curso se quedan aquí."
            confirm="Salir"
            onConfirm={() => run(signOut, SIGN_OUT)}
          />
          <ConfirmDialog
            trigger="Borrar la cuenta"
            variant="ghost"
            title="¿Borrar tu cuenta?"
            description="Se borran del servidor tus respuestas y resultados. Los que ya están en tus dispositivos se quedan, pero dejan de sincronizarse."
            confirm="Borrar la cuenta"
            danger
            onConfirm={() => run(deleteAccount, {})}
          />
        </Show>
      </ButtonStack>
      <Failure message={failure()} />
      <Show when={!accountEmail()}>
        <CenteredText look="note">
          Puedes practicar sin cuenta. Si entras, el servidor guarda tus respuestas y resultados, no
          tu correo ni tus hojas.
        </CenteredText>
      </Show>
      <ProgressCopy />
    </CenteredLayout>
  );
}

function stateText(): string {
  const state = syncState();
  switch (state.kind) {
    case "off":
      return state.ended
        ? "Tu sesión terminó. Entra otra vez para seguir sincronizando."
        : "Guarda tu progreso y sigue en otro dispositivo.";
    case "syncing":
      return "Sincronizando…";
    case "synced":
      return "Al día. Lo que respondas aquí aparece en tus otros dispositivos.";
    case "offline":
      return "Sin conexión. Se pondrá al día cuando vuelva.";
    case "failed":
      return SYNC_FAILURES[state.reason];
  }
}

const SYNC_FAILURES: Record<SyncFailure, string> = {
  full: "Tu cuenta ya no admite más respuestas. Las nuevas se quedan en este dispositivo.",
  busy: "Hay demasiados pedidos desde esta red. Vuelve a abrir la página en unos minutos.",
  storage: "Este dispositivo no tiene espacio para guardar tu progreso.",
  unavailable: "No se pudo sincronizar. Vuelve a abrir la página en unos minutos.",
};

type Failures = Partial<Record<Exclude<AccountResult, "done">, string>>;

const FAILURES: Required<Failures> = {
  refused: "Tu sesión terminó. Entra otra vez.",
  busy: "Hay demasiados pedidos desde esta red. Inténtalo en unos minutos.",
  offline: "No hay conexión. Inténtalo de nuevo cuando vuelva.",
  unavailable: "Algo falló en el servidor. Inténtalo en unos minutos.",
};

const SIGN_IN: Failures = {
  refused: "No se pudo confirmar tu correo. Inténtalo de nuevo.",
};

const SIGN_OUT: Failures = {
  offline: "Para salir hace falta conexión: antes se guarda lo que respondiste.",
};
