import "./theme.css";
import { toastRegion } from "@risinghq/ui/toast";
import { render } from "@solidjs/web";

import { App } from "./app.tsx";
import { openLog } from "./store/log.ts";
import { saveFinishedMocks } from "./store/mocks.ts";
import { startSync } from "./store/sync.ts";
import { showNewVersion } from "./update.ts";

// Pages choose what to show from the progress, so it has to be there first.
void openLog().then(() => {
  void saveFinishedMocks();
  render(() => <App />, document.body);
  // At the foot it would cover the buttons of a question.
  toastRegion({ side: "top", align: "center" });
  startSync();
});

if (import.meta.env.PROD) {
  showNewVersion();
  void navigator.serviceWorker?.register("/sw.js");
}
