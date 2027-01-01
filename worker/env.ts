import type { Practice } from "./practice.ts";
import type { ReadingLedger } from "./reading-ledger.ts";

/** The bindings of wrangler.toml, and the secrets that docs/development.md lists. */
export type Env = {
  ASSETS: Fetcher;
  PRACTICES: DurableObjectNamespace<Practice>;
  READINGS: DurableObjectNamespace<ReadingLedger>;
  REQUESTS: RateLimit;
  AI: TextModels;
  KEEP_DAYS: number;
  /** What handwriting may cost the whole site in a day. */
  DAILY_NEURONS: number;

  GOOGLE_TOKEN_URL: string;
  GITHUB_TOKEN_URL: string;
  GITHUB_EMAILS_URL: string;

  GOOGLE_CLIENT_ID: string;
  GOOGLE_CLIENT_SECRET: string;
  GITHUB_CLIENT_ID: string;
  GITHUB_CLIENT_SECRET: string;
  /** Signs the cookies. A new one signs everybody out and loses nothing. */
  SESSION_SECRET: string;
  /** Accounts that may not have handwriting read, as digests separated by spaces. */
  BLOCKED_READERS?: string;
};

/** The part of Workers AI in use. Its own types lag behind its models. */
type TextModels = { run(model: string, request: object): Promise<unknown> };
