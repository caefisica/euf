import { Button } from "@risinghq/ui/solid/button";

import type { Language } from "../content/types.ts";
import { language, setLanguage } from "../store/preferences.ts";

const LANGUAGES: Record<Language, { label: string; action: string }> = {
  es: { label: "ES", action: "Leer en español" },
  pt: { label: "PT", action: "Leer en portugués" },
};

const other = (): Language => (language() === "es" ? "pt" : "es");

/** Changes the language to read a question in. It names the other one. */
export function LanguageChoice() {
  return (
    <Button
      type="button"
      variant="ghost"
      aria-label={LANGUAGES[other()].action}
      title={LANGUAGES[other()].action}
      onClick={() => setLanguage(other())}
    >
      {LANGUAGES[other()].label}
    </Button>
  );
}
