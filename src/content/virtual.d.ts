declare module "virtual:papers" {
  export const PAPERS: import("./types.ts").Paper[];
  export const BODIES: Record<string, () => Promise<import("./types.ts").PaperBodies>>;
}
