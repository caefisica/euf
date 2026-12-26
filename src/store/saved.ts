import { createSignal } from "solid-js";

/** A signal kept in localStorage. Private windows may refuse to save: the app goes on without. */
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
      return false;
    }
  };

  // Only the other tabs get this event. Its key is null when everything was cleared.
  window.addEventListener("storage", (event) => {
    if (event.key === key || event.key === null) setValue({ current: read() });
  });

  return [() => value().current, update, read] as const;
}
