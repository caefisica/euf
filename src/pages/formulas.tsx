import { createMemo } from "solid-js";

import { PageLayout } from "../shell/page-layout.tsx";
import { WholeSpectrum } from "../spectrum/live-spectrum.tsx";
import { FormulaSections, loadFormulas } from "../theory/formulas.tsx";
import { Columns } from "../ui/columns.tsx";
import { Content } from "../ui/content.tsx";
import { Lead } from "../ui/lead.tsx";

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
