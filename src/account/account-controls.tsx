import { ConfirmDialog } from "../ui/confirm-dialog.tsx";
import type { Session } from "./session.ts";

/** The ways out of an account. */
export function AccountControls(props: { session: Session }) {
  return (
    <>
      <ConfirmDialog
        trigger="Salir"
        title="¿Salir de tu cuenta?"
        description="Tus respuestas y resultados quedan en tu cuenta y se quitan de este dispositivo. Tus hojas y el simulacro en curso se quedan aquí."
        confirm="Salir"
        onConfirm={() => void props.session.leave()}
      />
      <ConfirmDialog
        trigger="Borrar la cuenta"
        variant="ghost"
        title="¿Borrar tu cuenta?"
        description="Se borran del servidor tus respuestas y resultados. Los que ya están en tus dispositivos se quedan, pero dejan de sincronizarse."
        confirm="Borrar la cuenta"
        danger
        onConfirm={() => void props.session.remove()}
      />
    </>
  );
}
