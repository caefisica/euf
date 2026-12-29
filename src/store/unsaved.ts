import { toast } from "@risinghq/ui/toast";

let warned = false;

/** Says once per visit that this device keeps nothing: a full disk, or a private window. */
export function warnUnsaved(): void {
  if (warned) return;
  warned = true;
  toast.error({
    title: "No se pudo guardar",
    description: "Al cerrar la página perderás lo que hagas ahora.",
    action: { label: "Entendido" },
    dismissible: false,
  });
}
