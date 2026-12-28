import { defineConfig } from "vitest/config";

// Used in place of vite.config.ts, whose Solid plugin makes Node load the
// browser builds of packages. Wrangler needs the ones for Node.
export default defineConfig({
  test: {
    // A browser test has many steps. Each step has its own shorter limit, which
    // names what it waited for.
    testTimeout: 20_000,
    // A step may load a whole page while other files use the processor.
    expect: { poll: { timeout: 4000 } },
    // Several files start a browser or the Workers runtime. More at once run
    // out of memory on an 8 GB machine, and are slower.
    maxWorkers: 3,
  },
});
