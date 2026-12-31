export type AreaId = "mecanica" | "electromagnetismo" | "moderna" | "cuantica" | "termica";

/** The language a paper was printed in, or the only one we have it in. */
export type OriginalLanguage = "pt" | "en";

/** Which text of a question to read: as printed, or translated to Spanish. */
export type Reading = "original" | "es";

/** What the app knows about every question before it opens one. */
export type QuestionSummary = {
  /** Unique across papers: `2025-1/mc1a`. */
  id: string;
  paper: string;
  code: string;
  /** Its place in the paper, from 1. */
  number: number;
  /** What the original PDF calls it: its number, or its code in a paper without them. */
  label: string;
  area: AreaId;
  topics: string[];
  title: string;
  originalLanguage: OriginalLanguage;
  /** The id of the other version of this question, on the same idea. */
  sibling: string | undefined;
  needsPaper: boolean;
  /** The exam board annulled it, so everyone gets its mark. */
  annulled: true | undefined;
  /** A correct solution does not reach the official answer, so practice leaves it out. */
  flawed: true | undefined;
  /** How many more times it can be asked, each with other values. */
  otherValues: number;
  /** How many parts a written problem has. A multiple-choice question lacks it. */
  parts?: number;
};

export type Paper = {
  id: string;
  title: string;
  source: string;
  questions: QuestionSummary[];
  videos: AreaVideo[];
};

/** A solution on YouTube, and what tells it apart from the channel's others. */
export type VideoLink = { channel: string; detail: string; href: string };

/** A video that goes through an area of a paper. */
export type AreaVideo = VideoLink & { area: AreaId };

/** The text of a question as HTML. Option 0 is the official answer. */
export type QuestionText = {
  statement: string;
  /** The figures of the statement again, to print on the sheet. Empty without any. */
  figures: string;
  options: string[];
};

export type QuestionBody = {
  text: Record<Reading, QuestionText>;
  hints: string[];
  /** Why each option after the official one is wrong. */
  reasons: string[];
  solution: string;
  videos: VideoLink[];
};

/** The bodies of one paper, by question code: as printed, and then with each of its other values. */
export type PaperBodies = Record<string, QuestionBody[]>;

/** A problem in parts (a), (b), (c), solved on paper and marked by its reader. */
export type ProblemSummary = QuestionSummary & { parts: number };

/** A paper from the years when the exam was written by hand. */
export type WrittenPaper = Omit<Paper, "questions"> & { questions: ProblemSummary[] };

/** The text of a problem as HTML: what its parts share, and each part. */
export type ProblemText = Pick<QuestionText, "statement" | "figures"> & { parts: string[] };

/** The lists have one text for each part. */
export type ProblemBody = {
  text: Record<Reading, ProblemText>;
  hints: string[];
  /** Where the part ends, or what a good answer says, without the steps. */
  results: string[];
  solutions: string[];
};

/** The bodies of one written paper, by problem code. */
export type ProblemBodies = Record<string, ProblemBody>;

export type PageLink = { title: string; href: string };

/** A page of theory as HTML, and the notes that go further. */
export type TheorySheet = { html: string; notes: PageLink[] };

/** The formula sheet as HTML: what it is, and its sections in the printed order. */
export type FormulaSheet = { about: string; sections: { title: string; html: string }[] };
