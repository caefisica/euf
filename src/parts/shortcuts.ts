import { onSettled } from "solid-js";

/** Where a key already means something else: text being typed, a panel or a menu. */
const BUSY =
  "input:not([type=radio]), textarea, select, [role=dialog], [role=menu], [role=listbox]";

/** Hears the keys pressed on the page itself while the component is there. */
export function onPageKey(handle: (event: KeyboardEvent) => void) {
  const hear = (event: KeyboardEvent) => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.target instanceof Element && event.target.closest(BUSY)) return;
    handle(event);
  };
  onSettled(() => {
    document.addEventListener("keydown", hear);
    return () => document.removeEventListener("keydown", hear);
  });
}
