/** Where the site is published. Search engines and shared links need whole addresses. */
export const ORIGIN = "https://euf.caefisica.workers.dev";

/** The first address. While it differs from `ORIGIN`, it tells visitors that the site moved. */
export const OLD_ORIGIN = "https://euf.caefisica.workers.dev";

/**
 * Whether search engines may list the site. docs/development.md says what has to
 * be settled before this becomes true.
 */
export const IS_LISTED = false;

/** Whether a sheet can be typed by Claude. The Worker needs `CLAUDE_API_KEY` first. */
export const READS_HANDWRITING = false;
