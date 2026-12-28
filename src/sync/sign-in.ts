// What a page and the server say to each other to sign someone in or out. Every
// request is a POST: the provider sends the person back to a page of the app,
// and that page hands the code over.

export const SIGN_IN_PATH = "/api/sign-in";
export const FINISH_PATH = "/api/sign-in/finish";
export const SIGN_OUT_PATH = "/api/sign-out";
export const DELETE_PATH = "/api/delete-account";

/** The page that a provider sends the person back to. Both providers have it on record. */
export const RETURN_PATH = "/cuenta";

export type Provider = "google" | "github";

export type SignInRequest = { provider: Provider };
/** The provider's page to open. */
export type SignInAnswer = { url: string };

/** What the provider put in the address of the return page. */
export type FinishRequest = { code: string; state: string };
export type FinishAnswer = { email: string };

const MAX_LENGTH = 2048;

export function parseSignIn(value: unknown): SignInRequest | undefined {
  const provider = field(value, "provider");
  return provider === "google" || provider === "github" ? { provider } : undefined;
}

export function parseFinish(value: unknown): FinishRequest | undefined {
  const code = field(value, "code");
  const state = field(value, "state");
  return isShortText(code) && isShortText(state) ? { code, state } : undefined;
}

/** A text field of an answer, or undefined when it is not there. */
export function textField(value: unknown, name: string): string | undefined {
  const text = field(value, name);
  return typeof text === "string" ? text : undefined;
}

const field = (value: unknown, name: string): unknown =>
  typeof value === "object" && value !== null
    ? (value as Record<string, unknown>)[name]
    : undefined;

const isShortText = (value: unknown): value is string =>
  typeof value === "string" && value.length > 0 && value.length <= MAX_LENGTH;
