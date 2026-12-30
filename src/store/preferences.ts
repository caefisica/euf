import type { Language } from "../content/types.ts";
import { savedSignal } from "./saved.ts";

const [language, updateLanguage] = savedSignal<Language>("euf:language", "pt");

export { language };

export const setLanguage = (value: Language) => updateLanguage(() => value);

const [keptSheetOpen, updateSheetOpen] = savedSignal("euf:sheet-open", false);

/** Whether the sheet was open at the last question. */
export { keptSheetOpen };

export const keepSheetOpen = (open: boolean) => updateSheetOpen(() => open);
