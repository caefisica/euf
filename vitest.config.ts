import { defineConfig } from "vitest/config";

// Used in place of vite.config.ts, whose Solid plugin makes Node load the
// browser builds of packages. Wrangler needs the ones for Node.
export default defineConfig({
  test: {
    // A browser test has many steps. Each step has its own shorter limit, which
    // names what it waited for.
    testTimeout: 20_000,
    // Starting the Workers runtime takes over 10 s on a busy machine.
    hookTimeout: 60_000,
    // The limit of a step stops a hang. It must not measure speed: a page takes
    // almost 4 s to answer a click on a busy machine.
    expect: { poll: { timeout: 15_000 } },
    // Several files start a browser or the Workers runtime. More at once run
    // out of memory on an 8 GB machine, and are slower.
    maxWorkers: 3,
  },
});
