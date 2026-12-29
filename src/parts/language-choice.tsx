import { SegmentedControl } from "@risinghq/ui/solid/choice";

import type { Language } from "../content/types.ts";
import { language, setLanguage } from "../store/preferences.ts";
import styles from "./language-choice.module.css";

const LANGUAGES: { value: Language; label: string }[] = [
  { value: "es", label: "ES" },
  { value: "pt", label: "PT" },
];

/** The language to read a question in. */
export function LanguageChoice() {
  return (
    <div class={styles.choice}>
      <SegmentedControl
        aria-label="Idioma"
        options={LANGUAGES}
        value={language()}
        onValueChange={(value) => value && setLanguage(value as Language)}
      />
    </div>
  );
}
