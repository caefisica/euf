import { Accordion } from "@risinghq/ui/solid/accordion";
import { createMemo, For, untrack } from "solid-js";
import mathFunction from "tabler:math-function";

import { areaById } from "../content/areas.ts";
import type { AreaId, FormulaSheet } from "../content/types.ts";
import { paths } from "../router.ts";
import { Content } from "../ui/content.tsx";
import { Section } from "../ui/section.tsx";
import { SideDrawer } from "../ui/side-drawer.tsx";
import styles from "./formulas.module.css";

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
      trigger={{ label: "Formulario", icon: mathFunction }}
      title="Formulario de 2017-2"
      href={paths.formulario()}
    >
      <AreaFormulas area={props.area} />
    </SideDrawer>
  );
}

/** The whole formula sheet to scroll through, from the question's area on. */
export function FormulasFrom(props: { area: AreaId }) {
  const sheet = createMemo(() => loadFormulas());
  const sections = () => {
    const name = areaById(props.area)!.name;
    return sheet().sections.toSorted(
      (one, other) => Number(other.title === name) - Number(one.title === name),
    );
  };
  return (
    <div class={styles.sections}>
      <For each={sections()}>
        {(section) => (
          <Section title={section.title} size="small">
            <Content html={section.html} />
          </Section>
        )}
      </For>
    </div>
  );
}

function AreaFormulas(props: { area: AreaId }) {
  const sheet = createMemo(() => loadFormulas());
  return <FormulaSections sheet={sheet()} open={[areaById(props.area)!.name]} />;
}
