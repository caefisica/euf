import { resolve } from "node:path";

import { ui } from "@risinghq/ui/vite";
import solid from "@solidjs/vite-plugin";
import { defineConfig } from "vite";

import { icons } from "./build/icons.ts";
import { offline } from "./build/offline.ts";
import { content } from "./build/plugin.ts";
import { searchPages } from "./build/search.ts";
import { IS_LISTED } from "./build/site.ts";

const CONTENT = resolve(import.meta.dirname, "content");

export default defineConfig({
  build: {
    // `public/_headers` lets browsers keep this folder for a year. The address
    // `/assets` stays unused: some browsers kept the app's HTML under its names.
    assetsDir: "files",
    // A paper is one chunk, loaded when it is opened: 850 kB of MathML, 65 kB gzipped.
    chunkSizeWarningLimit: 2000,
  },
  // Where `bun run dev:api` listens. The Worker answers only its own origin, so
  // it has to see the host that the page was opened with.
  server: { proxy: { "/api": { target: "http://localhost:8787", changeOrigin: false } } },
  plugins: [
    content(CONTENT),
    icons(),
    solid(),
    ui({ theme: "ledger", prefs: true, content: ["content/**/*.md"] }),
    searchPages({ content: CONTENT, isListed: IS_LISTED }),
    offline(),
  ],
});
