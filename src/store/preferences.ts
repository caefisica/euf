import type { Language } from "../content/types.ts";
import { savedSignal } from "./saved.ts";

const [language, updateLanguage] = savedSignal<Language>("euf:language", "pt");
const [withoutPaper, updateWithoutPaper] = savedSignal("euf:without-paper", false);

export { language, withoutPaper };

export const setLanguage = (value: Language) => updateLanguage(() => value);
export const setWithoutPaper = (value: boolean) => updateWithoutPaper(() => value);
