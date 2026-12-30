import { createMemo } from "solid-js";

import { Content } from "../parts/content.tsx";
import { Lead } from "../parts/lead.tsx";
import { WholeSpectrum } from "../parts/live-spectrum.tsx";
import { PageLayout } from "../parts/page-layout.tsx";
import styles from "./exam.module.css";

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
      <div class="page">
        <div class={styles.text}>
          <Content html={html()} />
        </div>
      </div>
    </PageLayout>
  );
}
