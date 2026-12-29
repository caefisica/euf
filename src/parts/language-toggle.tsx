import { Button } from "@risinghq/ui/solid/button";

import type { Language } from "../content/types.ts";
import { language, setLanguage } from "../store/preferences.ts";

const OTHER_LANGUAGE: Record<Language, { value: Language; code: string; label: string }> = {
  pt: { value: "es", code: "ES", label: "Leer en español" },
  es: { value: "pt", code: "PT", label: "Ler em português" },
};

const other = () => OTHER_LANGUAGE[language()];

/** The other language to read a question in. */
export function LanguageToggle(props: { class?: string }) {
  return (
    <Button
      type="button"
      variant="ghost"
      class={props.class}
      aria-label={`${other().code}: ${other().label}`}
      title={other().label}
      onClick={() => setLanguage(other().value)}
    >
      {other().code}
    </Button>
  );
}
