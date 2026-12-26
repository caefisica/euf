import { SchemeToggle } from "@risinghq/ui/solid/prefs";
import { Errored, Loading } from "solid-js";

import { Footer } from "./parts/footer.tsx";
import { Broken } from "./parts/broken.tsx";
import { paths, Router } from "./router.ts";

export function App() {
  return (
    <Errored fallback={(error) => <Broken error={error()} />}>
      <Router>
        {(props) => (
          <>
            <header class="site-header">
              <a class="site-logo" href={paths()}>
                EUF
              </a>
              <div class="site-actions">
                <a class="site-link" href={paths.sincronizar()}>
                  Sincronizar
                </a>
                <SchemeToggle />
              </div>
            </header>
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
