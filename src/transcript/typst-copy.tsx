import { Button } from "@risinghq/ui/solid/button";
import { toast } from "@risinghq/ui/toast";

/** Copies the typed rows as Typst, for whoever writes their solutions there. */
export function TypstCopy(props: { rows: string[] }) {
  const copy = async () => {
    try {
      const { typstOf } = await import("./typst.ts");
      await navigator.clipboard.writeText(typstOf(props.rows));
      toast.success({ title: "Copiado en Typst" });
    } catch (error) {
      console.warn("The rows were not copied", error);
      toast.error({ title: "No se pudo copiar", description: "Inténtalo de nuevo." });
    }
  };
  return <Button onClick={copy}>Copiar en Typst</Button>;
}
