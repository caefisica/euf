import { createSignal, onSettled } from "solid-js";

/** Where the question floats over the sheet. The styles use the same sizes. */
const ROOMY = "(min-width: 60rem), (min-width: 40rem) and (min-height: 40rem)";

/** Whether the screen has room for more than the question. A phone does not. */
export function createRoomy() {
  const query = matchMedia(ROOMY);
  const [roomy, setRoomy] = createSignal(query.matches);

  onSettled(() => {
    const update = () => setRoomy(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  });

  return roomy;
}
