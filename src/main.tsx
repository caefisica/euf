import "./theme.css";
import { toastRegion } from "@risinghq/ui/toast";
import { render } from "@solidjs/web";

import { App } from "./app.tsx";
import { startSync } from "./store/sync.ts";

render(() => <App />, document.body);
// At the foot it would cover the buttons of a question.
toastRegion({ side: "top", align: "center" });
startSync();

if (import.meta.env.PROD) void navigator.serviceWorker?.register("/sw.js");
