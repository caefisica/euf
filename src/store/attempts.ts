import { createMemo, createRoot } from "solid-js";

import { latestAttempts, type Attempt } from "../practice/progress.ts";
import { savedSignal } from "./saved.ts";

const [attempts, updateAttempts] = savedSignal<Attempt[]>("euf:attempts", []);

export { attempts };

export const latest = createRoot(() => createMemo(() => latestAttempts(attempts())));

export function recordAttempt(attempt: Attempt): void {
  updateAttempts((saved) => [...saved, attempt]);
  // Asks the browser not to clear the progress when the device runs low on space.
  void navigator.storage?.persist?.();
}
