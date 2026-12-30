import { createMemo } from "solid-js";

import { PageLayout } from "../shell/page-layout.tsx";
import { WholeSpectrum } from "../spectrum/live-spectrum.tsx";
import { Article } from "../ui/article.tsx";
import { Lead } from "../ui/lead.tsx";

const loadExam = (): Promise<string> => import("virtual:exam").then((module) => module.default);

/** What the exam is, how to apply and what the mark is for. */
export default function ExamPage() {
  const html = createMemo(() => loadExam());
  return (
    <PageLayout
      title="El EUF"
      head={
        <Lead title="El EUF">
          <p>
            Unos 40 posgrados de Física de Brasil usan el EUF para elegir a sus estudiantes. Se toma
            dos veces al año.
          </p>
        </Lead>
      }
      light={<WholeSpectrum />}
    >
      <Article html={html()} />
    </PageLayout>
  );
}
