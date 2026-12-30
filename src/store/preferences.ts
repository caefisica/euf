import type { Language } from "../content/types.ts";
import { savedSignal } from "./saved.ts";

const [language, updateLanguage] = savedSignal<Language>("euf:language", "pt");

export { language };

export const setLanguage = (value: Language) => updateLanguage(() => value);
