import type { InkStroke } from "@risinghq/ui/ink";
import { lazy } from "solid-js";

import { SideDrawer } from "../ui/side-drawer.tsx";

/** What sets formulas is as large as the rest of the page: only this panel loads it. */
const CleanCopy = lazy(() => import("./clean-copy.tsx"));

type CleanCopyDrawerProps = {
  /** The name the sheet is saved under. */
  sheet: string;
  /** The HTML of the question, whose letters help to read the sheet. */
  question: string;
  strokes: InkStroke[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

/** The writing of a sheet as typed formulas, beside the sheet. */
export function CleanCopyDrawer(props: CleanCopyDrawerProps) {
  return (
    <SideDrawer title="En limpio" open={props.open} onOpenChange={props.onOpenChange}>
      <CleanCopy sheet={props.sheet} question={props.question} strokes={props.strokes} />
    </SideDrawer>
  );
}
