import "./listing.css";
import "./formulas.css";
import { createMemo } from "solid-js";

import { Content } from "../parts/content.tsx";
import { FormulaSections, loadFormulas } from "../parts/formulas.tsx";

export default function FormulasPage() {
  const sheet = createMemo(() => loadFormulas());
  return (
    <div class="listing formulas-page">
      <title>Formulario: EUF</title>
      <header class="page">
        <h1>Formulario</h1>
      </header>
      <div class="page formulas-columns">
        <Content html={sheet().about} />
        <FormulaSections sheet={sheet()} open={[]} />
      </div>
    </div>
  );
}
