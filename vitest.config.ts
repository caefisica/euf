import { defineConfig } from "vitest/config";

// Used in place of vite.config.ts, whose Solid plugin makes Node load the
// browser builds of packages. Wrangler needs the ones for Node.
export default defineConfig({});
