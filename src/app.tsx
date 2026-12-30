import { Errored, Loading } from "solid-js";

import { Broken } from "./parts/broken.tsx";
import { Footer } from "./parts/footer.tsx";
import { MovedNotice } from "./parts/moved-notice.tsx";
import { SiteHeader } from "./parts/site-header.tsx";
import { SkipLink } from "./parts/skip-link.tsx";
import { StaticPage } from "./parts/static-page.tsx";
import { Router } from "./router.ts";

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
