import { Accordion } from "@risinghq/ui/solid/accordion";
import { createMemo, untrack } from "solid-js";
import mathFunction from "tabler:math-function";

import { areaById } from "../content/areas.ts";
import type { AreaId, FormulaSheet } from "../content/types.ts";
import { paths } from "../router.ts";
import { Content } from "./content.tsx";
import styles from "./formulas.module.css";
import { SideDrawer } from "./side-drawer.tsx";

export const loadFormulas = (): Promise<FormulaSheet> =>
  import("virtual:formulas").then((module) => module.default);

type FormulaSectionsProps = {
  sheet: FormulaSheet;
  /** The titles of the sections that start open. */
  open: string[];
};

export function FormulaSections(props: FormulaSectionsProps) {
  const items = createMemo(() =>
    props.sheet.sections.map(({ title, html }) => ({
      value: title,
      title,
      content: <Content html={html} />,
    })),
  );
  return (
    <div class={styles.formulas}>
      <Accordion multiple items={items()} defaultValue={untrack(() => props.open)} />
    </div>
  );
}

/** The formula sheet beside a question, open at the question's area. */
export function FormulasDrawer(props: { area: AreaId }) {
  return (
    <SideDrawer
      icon={mathFunction}
      trigger="Formulario"
      title="Formulario de 2017-2"
      href={paths.formulario()}
    >
      <AreaFormulas area={props.area} />
    </SideDrawer>
  );
}

function AreaFormulas(props: { area: AreaId }) {
  const sheet = createMemo(() => loadFormulas());
  return <FormulaSections sheet={sheet()} open={[areaById(props.area)!.name]} />;
}
