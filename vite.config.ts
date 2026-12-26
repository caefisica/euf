import { resolve } from "node:path";

import { ui } from "@risinghq/ui/vite";
import solid from "@solidjs/vite-plugin";
import { defineConfig } from "vite";

import { offline } from "./build/offline.ts";
import { content } from "./build/plugin.ts";

const CONTENT = resolve(import.meta.dirname, "content");

export default defineConfig({
  // A paper is one chunk, loaded when it is opened: 850 kB of MathML, 65 kB gzipped.
  build: { chunkSizeWarningLimit: 2000 },
  plugins: [
    content(CONTENT),
    solid(),
    ui({ theme: "ledger", prefs: true, content: ["content/**/*.md"] }),
    offline(),
  ],
});
