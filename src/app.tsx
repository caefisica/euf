import { Errored, Loading } from "solid-js";

import { Broken } from "./parts/broken.tsx";
import { Footer } from "./parts/footer.tsx";
import { SiteHeader } from "./parts/site-header.tsx";
import { Router } from "./router.ts";

export function App() {
  return (
    <Errored fallback={(error) => <Broken error={error()} />}>
      <Router>
        {(props) => (
          <>
            <SiteHeader />
            <main>
              <Loading>{props.children}</Loading>
            </main>
            <Footer />
          </>
        )}
      </Router>
    </Errored>
  );
}
