import type { Reading } from "../content/types.ts";
import { savedSignal } from "./saved.ts";

/** Browsers already hold "pt" for the original, whatever its language. */
const [saved, updateSaved] = savedSignal<"pt" | "es">("euf:language", "pt");

export const reading = (): Reading => (saved() === "es" ? "es" : "original");

export const setReading = (value: Reading) => updateSaved(() => (value === "es" ? "es" : "pt"));
