import { useParams, useSearchParams } from "@solidjs/router";
import { createMemo, Show } from "solid-js";

import { paperById } from "../content/papers.ts";
import { MockExam } from "../mock/mock-exam.tsx";
import { roundNamed } from "../navigation/addresses.ts";
import { MOCK_PAPERS } from "../practice/mock-papers.ts";
import NotFound from "./not-found.tsx";

/** A mock exam. `?pregunta=` opens a question, and without it the index shows. */
export default function MockPage() {
  const params = useParams<{ paper: string }>();
  const [search] = useSearchParams();
  const paper = createMemo(() =>
    MOCK_PAPERS.has(params.paper) ? paperById(params.paper) : undefined,
  );
  return (
    <Show when={paper()} keyed fallback={<NotFound />}>
      {(shown) => (
        <MockExam
          paper={shown}
          place={{
            number: Number(search["pregunta"]) || undefined,
            startedAt: Number(search["intento"]) || undefined,
            round: roundNamed(search["ronda"]),
          }}
        />
      )}
    </Show>
  );
}
