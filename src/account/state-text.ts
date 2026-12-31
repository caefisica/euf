import { syncState, type SyncFailure } from "../store/sync.ts";

/** Where the progress is, as the reader needs to know it. */
export function stateText(): string {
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
