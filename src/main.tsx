import "./theme.css";
import { render } from "@solidjs/web";

import { App } from "./app.tsx";

render(() => <App />, document.body);

if (import.meta.env.PROD) void navigator.serviceWorker?.register("/sw.js");
