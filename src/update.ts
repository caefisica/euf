/**
 * Loads the page again when a newer version of the site takes over, so that a
 * visit does not stay on the version saved the last time. A page that has been
 * clicked, tapped or typed on is left alone: its reader is in the middle of
 * something, and the next load shows the new version.
 */
export function showNewVersion(): void {
  const workers = navigator.serviceWorker;
  // On the first visit the worker that takes over is of this same version.
  if (!workers?.controller) return;

  workers.addEventListener("controllerchange", reloadIfUntouched, { once: true });
}

const reloadIfUntouched = () => {
  if (navigator.userActivation?.hasBeenActive === false) location.reload();
};
