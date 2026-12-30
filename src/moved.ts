import { OLD_ORIGIN, ORIGIN } from "../build/site.ts";

/**
 * Whether this page was opened at the address that the site left. Both addresses
 * serve the same site, but a browser keeps what it saved for each one apart.
 */
export const hasMoved = OLD_ORIGIN !== ORIGIN && location.origin === OLD_ORIGIN;

export const NEW_HOST = new URL(ORIGIN).host;

/** The same page at the new address. */
export const newAddress = (path: string): string => ORIGIN + path;
