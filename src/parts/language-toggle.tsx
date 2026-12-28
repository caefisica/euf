import { Button } from "@risinghq/ui/solid/button";

import type { Language } from "../content/types.ts";
import { language, setLanguage } from "../store/preferences.ts";

const OTHER_LANGUAGE: Record<Language, { value: Language; label: string }> = {
  pt: { value: "es", label: "Español" },
  es: { value: "pt", label: "Português" },
};

const other = () => OTHER_LANGUAGE[language()];

/** The other language to read a question in. */
export function LanguageToggle(props: { class?: string }) {
  return (
    <Button
      type="button"
      variant="ghost"
      class={props.class}
      onClick={() => setLanguage(other().value)}
    >
      {other().label}
    </Button>
  );
}
