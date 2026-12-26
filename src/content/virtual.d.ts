declare module "virtual:papers" {
  export const PAPERS: import("./types.ts").Paper[];
  export const BODIES: Record<string, () => Promise<import("./types.ts").PaperBodies>>;
}

declare module "virtual:theory" {
  /** The theory sheets, by topic. */
  export const SHEETS: Record<string, () => Promise<import("./types.ts").TheorySheet>>;
}
