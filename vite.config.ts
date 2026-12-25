import { resolve } from "node:path";

import { ui } from "@risinghq/ui/vite";
import solid from "@solidjs/vite-plugin";
import { defineConfig } from "vite";

import { offline } from "./build/offline.ts";
import { papers } from "./build/plugin.ts";

const CONTENT = resolve(import.meta.dirname, "content");

export default defineConfig({
  plugins: [
    papers(CONTENT),
    solid(),
    ui({ theme: "ledger", prefs: true, content: ["content/**/*.md"] }),
    offline(),
  ],
});
