import type { Family } from "../../build/values.ts";
import { cuantica } from "./cuantica.ts";
import { electromagnetismo } from "./electromagnetismo.ts";
import { mecanica } from "./mecanica.ts";
import { moderna } from "./moderna.ts";
import { termica } from "./termica.ts";

/** Every question that can be asked with other values. */
export const FAMILIES: Family[] = [
  ...mecanica,
  ...electromagnetismo,
  ...moderna,
  ...cuantica,
  ...termica,
];
