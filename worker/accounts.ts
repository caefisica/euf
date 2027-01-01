// Who is asking. An account is a verified email address, whichever provider
// vouches for it. The address is only in the person's cookie: the server keeps
// the practice under a digest of it.

import type { FinishRequest, Provider } from "../src/sync/sign-in.ts";
import { openCookie, removedCookie, sealedCookie } from "./cookies.ts";
import { randomToken, sha256 } from "./encoding.ts";
import type { Env } from "./env.ts";
import { authorizeUrl, identify, type Handshake } from "./providers.ts";

const HANDSHAKE = "handshake";
const HANDSHAKE_SECONDS = 10 * 60;
const SESSION = "session";
const SESSION_SECONDS = 365 * 24 * 60 * 60;

/** `epoch` is the life of the practice that it opens. Deleting the account ends every session. */
export type Session = { email: string; epoch: string };

export async function startSignIn(env: Env, origin: string, provider: Provider) {
  const handshake: Handshake = { provider, state: randomToken(), verifier: randomToken() };
  return {
    url: await authorizeUrl(env, origin, handshake),
    cookies: [await sealedCookie(env.SESSION_SECRET, HANDSHAKE, handshake, HANDSHAKE_SECONDS)],
  };
}

/** Undefined when this browser did not start the sign-in, or the provider does not vouch for it. */
export async function finishSignIn(
  env: Env,
  request: Request,
  { code, state }: FinishRequest,
): Promise<{ email: string; cookies: string[] } | undefined> {
  const handshake = await openCookie<Handshake>(env.SESSION_SECRET, HANDSHAKE, request);
  if (!handshake || handshake.state !== state) return undefined;

  const email = await identify(env, new URL(request.url).origin, handshake, code);
  if (!email) return undefined;

  const practice = await practiceOf(env, email);
  const session: Session = { email, epoch: await practice.open() };
  return {
    email,
    cookies: [
      await sealedCookie(env.SESSION_SECRET, SESSION, session, SESSION_SECONDS),
      removedCookie(HANDSHAKE),
    ],
  };
}

export const sessionOf = (env: Env, request: Request): Promise<Session | undefined> =>
  openCookie<Session>(env.SESSION_SECRET, SESSION, request);

export const endedSession = (): string => removedCookie(SESSION);

/** Cloudflare shows the names of objects, so a name must not show the address. */
export const accountOf = (email: string): Promise<string> => sha256(`email:${email}`);

export const practiceOf = async (env: Env, email: string) =>
  env.PRACTICES.getByName(await accountOf(email));
