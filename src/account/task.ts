import { createSignal } from "solid-js";

/** Work that a button starts and that ends in a sentence for the reader. */
export type Task = ReturnType<typeof createTask>;

export function createTask() {
  const [busy, setBusy] = createSignal(false);
  const [message, setMessage] = createSignal("");
  let isRunning = false;

  /** A press while the last one still runs does nothing. */
  const run = async (work: () => Promise<string>) => {
    if (isRunning) return;
    isRunning = true;
    setBusy(true);
    setMessage("");

    const said = await work();

    isRunning = false;
    setBusy(false);
    setMessage(said);
  };

  return { busy, message, run };
}
