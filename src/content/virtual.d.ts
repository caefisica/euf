declare module "virtual:papers" {
  export const PAPERS: import("./types.ts").Paper[];
  export const BODIES: Record<string, () => Promise<import("./types.ts").PaperBodies>>;
}

declare module "virtual:problems" {
  export const WRITTEN_PAPERS: import("./types.ts").WrittenPaper[];
  export const PROBLEM_BODIES: Record<string, () => Promise<import("./types.ts").ProblemBodies>>;
}

declare module "virtual:theory" {
  /** The theory sheets, by topic. */
  export const SHEETS: Record<string, () => Promise<import("./types.ts").TheorySheet>>;
}

declare module "virtual:exam" {
  /** What the exam is and how to apply, as HTML. */
  const html: string;
  export default html;
}

declare module "virtual:formulas" {
  const sheet: import("./types.ts").FormulaSheet;
  export default sheet;
}
