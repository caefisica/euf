import { createSignal } from "solid-js";

import {
  deleteAccount,
  finishSignIn,
  signOut,
  startSignIn,
  type AccountResult,
} from "../store/sync.ts";
import type { Provider } from "../sync/sign-in.ts";

export type Session = ReturnType<typeof createSession>;

/** Signing in and out, one at a time, with the sentence that says why it failed. */
export function createSession(options: { busy: boolean; onDone: () => void }) {
  const [busy, setBusy] = createSignal(options.busy);
  const [failure, setFailure] = createSignal<string>();

  const run = async (action: () => Promise<AccountResult>, failures: Failures) => {
    setBusy(true);
    setFailure(undefined);
    const result = await action();
    setBusy(false);
    setFailure(result === "done" ? undefined : { ...FAILURES, ...failures }[result]);
    if (result === "done") options.onDone();
  };

  return {
    busy,
    failure,
    enter: (provider: Provider) => run(() => startSignIn(provider), SIGN_IN),
    /** The provider's page sent the reader back. Without a code, they said no there. */
    comeBack: async ({ code, state }: { code: string | null; state: string }) => {
      if (code) await run(() => finishSignIn({ code, state }), SIGN_IN);
      else setBusy(false);
    },
    leave: () => run(signOut, SIGN_OUT),
    remove: () => run(deleteAccount, {}),
  };
}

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
