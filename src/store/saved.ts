import { createSignal } from "solid-js";

import { warnUnsaved } from "./unsaved.ts";

/** A signal kept in localStorage. When the browser refuses to save, the app says so and goes on. */
export function savedSignal<T>(key: string, initial: T) {
  /** What is saved now, which another tab may have changed. */
  const read = (): T => {
    try {
      const text = localStorage.getItem(key);
      return text === null ? initial : (JSON.parse(text) as T);
    } catch {
      return initial;
    }
  };

  const [value, setValue] = createSignal<{ current: T }>({ current: read() });

  /**
   * Changes what is saved now, so that two open tabs do not undo each other.
   * Returns false when the change counts only until the page closes.
   */
  const update = (change: (saved: T) => T): boolean => {
    const next = change(read());
    setValue({ current: next });
    try {
      localStorage.setItem(key, JSON.stringify(next));
      return true;
    } catch {
      warnUnsaved();
      return false;
    }
  };

  // Only the other tabs get this event. Its key is null when everything was cleared.
  window.addEventListener("storage", (event) => {
    if (event.key === key || event.key === null) setValue({ current: read() });
  });

  return [() => value().current, update, read] as const;
}
