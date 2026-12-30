import "./static-page.css";

/**
 * The text that the build wrote into the document, to show in the app's place
 * for it until the page is ready. Only the first page has one.
 */
export function StaticPage() {
  const written = document.querySelector<HTMLElement>("#static-page");
  // Moving it starts its delay again, which would hide text already on screen.
  if (written && getComputedStyle(written).visibility === "visible") {
    written.style.animation = "none";
  }
  return written;
}
