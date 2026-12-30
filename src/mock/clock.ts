import { createSignal, onSettled } from "solid-js";

import { deadline, formatMinutes, type MockRun } from "../practice/mock.ts";

/** The time, kept up to the second while the page is open. */
export function createClock(): () => number {
  const [now, setNow] = createSignal(Date.now());
  onSettled(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  });
  return now;
}

export const timeLeft = (run: MockRun, now: number) =>
  formatMinutes(Math.max(0, deadline(run) - now));
