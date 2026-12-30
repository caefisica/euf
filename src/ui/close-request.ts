import { createEffect } from "solid-js";

/** Android's Back button and Escape. Not every browser has it yet. */
declare const CloseWatcher: { new (): EventTarget & { destroy(): void } } | undefined;

/** While something is open, Android's Back button closes it and leaves the page alone. */
export function onCloseRequest(isOpen: () => boolean, close: () => void) {
  createEffect(isOpen, (open) => {
    if (!open || typeof CloseWatcher === "undefined") return undefined;

    const watcher = new CloseWatcher();
    watcher.addEventListener("close", close);
    return () => watcher.destroy();
  });
}
