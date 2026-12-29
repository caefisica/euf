import "./theme.css";
import { toastRegion } from "@risinghq/ui/toast";
import { render } from "@solidjs/web";

import { App } from "./app.tsx";
import { reloadWhenStale } from "./stale.ts";
import { startSync } from "./store/sync.ts";

reloadWhenStale();
render(() => <App />, document.body);
// At the foot it would cover the buttons of a question.
toastRegion({ side: "top", align: "center" });
startSync();

if (import.meta.env.PROD) void navigator.serviceWorker?.register("/sw.js");
