import "./theme.css";
import { render } from "@solidjs/web";

import { App } from "./app.tsx";
import { startSync } from "./store/sync.ts";

render(() => <App />, document.body);
startSync();

if (import.meta.env.PROD) void navigator.serviceWorker?.register("/sw.js");
