import { useBeforeLeave, useLocation } from "@solidjs/router";
import { createEffect } from "solid-js";

import "./logo-glide.css";

/** The browser holds the old picture until the new page is there, but no longer than this. */
const LONGEST_HOLD = 1500;

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

/** Whether the page at `path` is a question, which has the logo in its own line. */
const isQuestion = (path: string) => /^\/(pruebas\/[^/]+\/[^/]+|repaso)\/?$/.test(path);

/** Between a question and the rest of the site, the logo moves from one place to the other. */
export function useLogoGlide() {
  const location = useLocation();
  let arrive: (() => void) | undefined;

  createEffect(
    () => location.pathname,
    () => arrive?.(),
  );

  useBeforeLeave((leave) => {
    // The browser has its own motion for Back and Forward, which come as a number.
    if (leave.defaultPrevented || typeof leave.to !== "string") return;
    if (!document.startViewTransition || matchMedia(REDUCED_MOTION).matches) return;

    const next = new URL(leave.to, window.location.href).pathname;
    if (isQuestion(next) === isQuestion(leave.from.pathname)) return;

    leave.preventDefault();
    document.startViewTransition(() => {
      const arrived = new Promise<void>((resolve) => {
        arrive = resolve;
        setTimeout(resolve, LONGEST_HOLD);
      });
      leave.retry(true);
      return arrived;
    });
  });
}
