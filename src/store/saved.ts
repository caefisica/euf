import { createSignal } from "solid-js";

/** A signal kept in localStorage. Private windows may refuse to save: the app goes on without. */
export function savedSignal<T>(key: string, initial: T) {
  const read = (): T => {
    try {
      const text = localStorage.getItem(key);
      return text === null ? initial : (JSON.parse(text) as T);
    } catch {
      return initial;
    }
  };

  const [value, setValue] = createSignal<{ current: T }>({ current: read() });

  /** Changes what is saved now, so that two open tabs do not undo each other. */
  const update = (change: (saved: T) => T) => {
    const next = change(read());
    setValue({ current: next });
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      // The answer still counts until the page closes.
    }
  };

  return [() => value().current, update] as const;
}
