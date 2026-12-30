import { createMemo } from "solid-js";

import { Columns } from "../parts/columns.tsx";
import { Content } from "../parts/content.tsx";
import { FormulaSections, loadFormulas } from "../parts/formulas.tsx";
import { Lead } from "../parts/lead.tsx";
import { WholeSpectrum } from "../parts/live-spectrum.tsx";
import { PageLayout } from "../parts/page-layout.tsx";

/** What the sheet is stays beside it. */
export default function FormulasPage() {
  const sheet = createMemo(() => loadFormulas());
  return (
    <PageLayout title="Formulario" head={<Lead title="Formulario" />} light={<WholeSpectrum />}>
      <Columns class="page" first="22rem">
        <Content html={sheet().about} />
        <section>
          <h2 class="visually-hidden">Fórmulas por área</h2>
          <FormulaSections sheet={sheet()} open={[]} />
        </section>
      </Columns>
    </PageLayout>
  );
}
