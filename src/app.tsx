import { Errored, Loading } from "solid-js";

import { Router } from "./router.ts";
import { Broken } from "./shell/broken.tsx";
import { Footer } from "./shell/footer.tsx";
import { MovedNotice } from "./shell/moved-notice.tsx";
import { SiteHeader } from "./shell/site-header.tsx";
import { SkipLink } from "./shell/skip-link.tsx";
import { StaticPage } from "./shell/static-page.tsx";

export function App() {
  return (
    <Errored fallback={(error) => <Broken error={error()} />}>
      <Router>
        {(props) => (
          <>
            <SkipLink to="main" />
            <SiteHeader />
            <MovedNotice />
            <main id="main" tabindex="-1">
              <Loading fallback={<StaticPage />}>{props.children}</Loading>
            </main>
            <Footer />
          </>
        )}
      </Router>
    </Errored>
  );
}
