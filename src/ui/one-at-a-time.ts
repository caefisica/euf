import { createEffect } from "solid-js";

const closers = new Map<string, () => void>();

/** Opening something closes what was open at the same place, or it would cover it. */
export function oneAtATime(isOpen: () => boolean, place: () => string, close: () => void) {
  createEffect(
    () => (isOpen() ? place() : undefined),
    (taken) => {
      if (!taken) return undefined;

      closers.get(taken)?.();
      closers.set(taken, close);
      return () => {
        if (closers.get(taken) === close) closers.delete(taken);
      };
    },
  );
}
