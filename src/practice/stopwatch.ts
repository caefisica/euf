/** Counts the seconds that a page is on screen, not those behind another tab or a locked phone. */
export function startStopwatch(): { seconds: () => number; stop: () => void } {
  let counted = 0;
  let visibleSince = document.hidden ? undefined : performance.now();

  const elapsed = () =>
    counted + (visibleSince === undefined ? 0 : performance.now() - visibleSince);

  const onVisibility = () => {
    counted = elapsed();
    visibleSince = document.hidden ? undefined : performance.now();
  };
  document.addEventListener("visibilitychange", onVisibility);

  return {
    seconds: () => Math.round(elapsed() / 1000),
    stop: () => document.removeEventListener("visibilitychange", onVisibility),
  };
}
