export type AreaId = "mecanica" | "electromagnetismo" | "moderna" | "cuantica" | "termica";

export type Language = "pt" | "es";

/** What the app knows about every question before it opens one. */
export type QuestionSummary = {
  /** Unique across papers: `2025-1/mc1a`. */
  id: string;
  paper: string;
  code: string;
  number: number;
  area: AreaId;
  topics: string[];
  title: string;
  /** The id of the other version of this question, on the same idea. */
  sibling: string | undefined;
  needsPaper: boolean;
  /** The exam board annulled it, so everyone gets its mark. */
  annulled: true | undefined;
};

export type Paper = {
  id: string;
  title: string;
  source: string;
  questions: QuestionSummary[];
};

/** The text of a question as HTML. Option 0 is the official answer. */
export type QuestionText = { statement: string; options: string[] };

export type QuestionBody = {
  text: Record<Language, QuestionText>;
  hints: string[];
  solution: string;
};

/** The bodies of one paper, by question code. */
export type PaperBodies = Record<string, QuestionBody>;

export type PageLink = { title: string; href: string };

/** A page of theory as HTML, the notes that go further and the results proved in Lean. */
export type TheorySheet = { html: string; notes: PageLink[]; proofs: PageLink[] };

/** The formula sheet as HTML: what it is, and its sections in the printed order. */
export type FormulaSheet = { about: string; sections: { title: string; html: string }[] };
