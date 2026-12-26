import { parse } from "yaml";

/** Splits a content file into its YAML front matter and the Markdown after it. */
export function splitFront<Front>(source: string): { front: Front; text: string } {
  const match = /^---\n([\s\S]+?)\n---\n([\s\S]+)$/.exec(source);
  if (!match) throw new Error("starts with no front matter");
  return { front: parse(match[1]!) as Front, text: match[2]! };
}

/** Runs a step on a file and names the file when the step fails. */
export function naming<Result>(path: string, step: () => Result): Result {
  try {
    return step();
  } catch (error) {
    throw new Error(`${path}: ${error instanceof Error ? error.message : error}`, { cause: error });
  }
}
