// A tab left open through a few updates asks for files that the server no longer
// has. Loading the page again brings the current version.

const RELOADED_AT = "euf:reloaded-at";
/** A file that is missing for another reason must not reload the page for ever. */
const REST = 60_000;

/** Reloads the page when a part of the app is gone. Call it once, before the first render. */
export function reloadWhenStale(): void {
  addEventListener("vite:preloadError", (event) => {
    if (!navigator.onLine || !mayReload()) return;
    event.preventDefault();
    location.reload();
  });
}

function mayReload(): boolean {
  try {
    if (Date.now() - Number(sessionStorage.getItem(RELOADED_AT)) < REST) return false;
    sessionStorage.setItem(RELOADED_AT, String(Date.now()));
    return true;
  } catch {
    return false;
  }
}
