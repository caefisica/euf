import { createSignal } from "solid-js";

import { warnUnsaved } from "./unsaved.ts";

/**
 * A signal kept in localStorage. When the browser refuses to save, the app says
 * so, goes on, and tries again with the next change.
 */
export function savedSignal<T>(key: string, initial: T) {
  /** Changes that the browser refused to save. */
  let unsaved: ((saved: T) => T)[] = [];

  const stored = (): T => {
    try {
      const text = localStorage.getItem(key);
      return text === null ? initial : (JSON.parse(text) as T);
    } catch {
      return initial;
    }
  };

  /** What is saved now, which another tab may have changed, with what is still unsaved here. */
  const read = (): T => unsaved.reduce((current, change) => change(current), stored());

  const [value, setValue] = createSignal<{ current: T }>({ current: read() });

  /**
   * Changes what is saved now, so that two open tabs do not undo each other.
   * The change can run more than once, so it must depend only on what it gets.
   * Returns false when it counts only until the page closes.
   */
  const update = (change: (saved: T) => T): boolean => {
    unsaved.push(change);
    const next = read();
    setValue({ current: next });
    try {
      localStorage.setItem(key, JSON.stringify(next));
      unsaved = [];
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
