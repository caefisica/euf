import type { Practice } from "./practice.ts";

/** The bindings that wrangler.toml declares. */
export type Env = {
  ASSETS: Fetcher;
  PRACTICES: DurableObjectNamespace<Practice>;
  REQUESTS: RateLimit;
  NEW_PRACTICES: RateLimit;
  KEEP_DAYS: number;
};
