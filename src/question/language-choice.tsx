import { Button } from "@risinghq/ui/solid/button";

import type { OriginalLanguage, Reading } from "../content/types.ts";
import { reading, setReading } from "../store/preferences.ts";

const LANGUAGES: Record<OriginalLanguage | "es", { label: string; action: string }> = {
  es: { label: "ES", action: "Leer en español" },
  pt: { label: "PT", action: "Leer en portugués" },
  en: { label: "EN", action: "Leer en inglés" },
};

const otherReading = (): Reading => (reading() === "es" ? "original" : "es");

/** Changes the language to read a question in. It names the other one. */
export function LanguageChoice(props: { original: OriginalLanguage }) {
  const other = () => LANGUAGES[otherReading() === "es" ? "es" : props.original];

  return (
    <Button
      type="button"
      variant="ghost"
      aria-label={other().action}
      title={other().action}
      onClick={() => setReading(otherReading())}
    >
      {other().label}
    </Button>
  );
}
