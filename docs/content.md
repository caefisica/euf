# Add questions and theory

The build rejects an incomplete file and says what is missing.

Docs, code and commit messages are in English. What the site shows is in
Spanish, and each question is also in its original Portuguese. When we only have
a paper in English, its questions start with `# en` instead of `# pt`.

## A question

Each paper is a folder in `content/pruebas/`. Its `paper.json` lists the
questions in printed order. When the PDF prints codes such as "EM4A" and no
numbers, `"unnumbered": true` makes the site show the codes too. Each question
is a Markdown file:

```md
---
title: Soga levantada con velocidad constante
topics: [muchas-particulas, newton]
paper: false
---

# pt

The original question, with formulas between $ and figures from `figures/`.

- [x] The official answer, always first
- [ ] The other four

# es

The translation. Leave out the options when they are only formulas.

# pistas

1. From the most general hint to the most specific.

# errores

1. Why the first wrong option is wrong. One reason for each, in their order.

# solución

The steps to the official answer.
```

- `topics` uses the identifiers in `src/content/areas.ts`.
- `paper` says whether the question needs pencil and paper. The list of
  a paper marks the questions that do not.
- `annulled: true` marks a question that the exam annulled. It counts as correct
  in a mock exam.
- `flawed: true` marks a question whose official answer does not follow from the
  statement. Its page says so before the statement, and practice never picks it.
  A mock exam still scores the official answer, as the real one does. The
  solution explains the error.
- The site shuffles the options, so a solution never refers to one by its
  letter.
- A reason in `# errores` names the mistake that leads to its option, in one to
  three sentences. When no mistake leads there, it says what rules the option
  out: its units, its sign or a limit case.
- A solution shows the whole path. It names the principle and says why it
  applies, defines each symbol, writes every line of algebra and justifies each
  approximation. It never puts "al resolver" or "se obtiene" in place of the
  work. It can quote a formula from the exam's formula sheet by name.
- `calculations/<paper>.py` recalculates the results in the solutions. Run
  `bun run calculate` when you write or change one, or
  `bun run calculate 2022-1` for a single paper.
- On a phone, a formula on its own line breaks before the second `=`, before
  `\Rightarrow` and between the formulas of a list. A long sum breaks wherever
  it has `\allowbreak`.
- A formula inside a sentence or an option breaks only at `\allowbreak`. Put one
  in any that is wider than about 300 px. A break cannot fall between `\left` and
  `\right`: use plain brackets or `\big`.
- `mc1a` and `mc1b` are two versions of the same idea. After a wrong answer, the
  other version comes up the next day. After a right answer with hints, it comes
  up in three days, and after a right answer without help, in three weeks.
  Several tries on one day count as the worst of them.
- An answered question opens as it was left. "Reintentar" asks it anew, with
  other values when it has them.
- Practice alternates these reviews with new questions and never ends. A review
  session (`/repaso`) gives only the reviews that are due, and then ends.
- Practice never gives new questions from the papers in `src/practice/mock-papers.ts`,
  which are kept for mock exams.
- Statements numbered `I.`, `II.`, `III.` become a list when each one takes a
  single line. After a statement with a formula on its own line, the rest stay as
  paragraphs with their numbers.
- A `plot` block draws a graph from its points. `build/plot.ts` describes its
  fields.

## A question with other values

A calculation can come back with other numbers, so that nobody answers it from
memory. Each area has a file in `content/valores/`, and each question in it is a
family:

```ts
family({
  question: "2022-1/mc1a",
  printed: { n: 2 },
  others: [{ n: 3 }, { n: 4 }],
  write({ n }) {
    return {
      pt: [`r=${n}R`],
      answer: `$${n ** 2}$`,
      mistakes: [[`$${n}$`, "olvida que la distancia va al cuadrado."] /* three more */],
      solution: `The steps, with the values of this set.`,
    };
  },
});
```

- `pt` lists the phrases of the statement that hold a value. Each one appears
  once in the statement. Add `es` when the translation words them differently,
  and `hints` when a hint names a value.
- `printed` holds the exam's own values. The build stops if they do not give the
  official answer, or if two options of another set are equal.
- `mistakes` holds the four wrong options. Each one comes from a real mistake,
  and the solution tells the reader which.
- Write the options in Portuguese. The "e" between two values becomes "y" in
  Spanish.
- Choose values that keep the numbers easy without a calculator, as the exam
  does.
- A figure stays as printed, so leave out a question whose figure shows a value.
- Practice asks the printed question first and other values after that. The
  "Con otros valores" series starts with other values.

## A written problem

The exams before 2020 have problems in parts and no options. Each paper is a
folder in `content/problemas/`, with the same `paper.json`. Each problem is a
Markdown file:

```md
---
title: Péndulo con varilla rígida
topics: [lagrange, oscilaciones]
---

# pt

The statement that all the parts share.

(a) The first part.

(b) The second part.

# es

# pistas

(a) One hint for the part.

# resultados

(a) Where the part ends.

# solución

(a) The whole path to it.
```

- Every section has the same parts, in order, or the build stops. Write roman
  numerals at the start of a line in bold, `**(i)**`, so that they do not count
  as a part.
- The reader solves a part, compares the result and says whether it came out. So
  the result holds only the answer, with any choice that changes its form, such
  as the origin of the energy. When the part asks for reasons or a sketch, the
  result says what a good answer includes.
- Written problems have their own list on the home page. Practice and mock exams
  leave them out, and a review session brings back the ones that were missed.
- `calculations/<paper>.py` recalculates their results too.

## Solutions on YouTube

A paper's `videos.json` lists the videos that solve it. The paper page links to
them under each area, and a question links to them after its solution:

```json
[
  {
    "id": "WauWel65Vy8",
    "channel": "Uai Física",
    "subjects": ["mc"],
    "starts": { "mc1": 21, "mc2": 157 }
  }
]
```

- `subjects` holds the first letters of the codes that the video covers.
- `starts` holds the second at which each question begins. `mc1` stands for both
  `mc1a` and `mc1b`. Check that the author numbers the questions as the paper
  does. Leave `starts` out when you cannot tell.
- `part` numbers the videos that share a subject.
- `incomplete` marks a video whose other parts are not public.

## The exam page

`content/examen.md` explains the exam and how to apply. Update its dates when a
new notice comes out, and check then how each programme uses the score.

## The theory of a topic

Each topic in `src/content/areas.ts` has a sheet in `content/teoria/`, named
after the topic's identifier:

```md
---
notes:
  Leyes de Kepler: mecánica-analítica/7-fuerzas-centrales
---

## Ideas

## Fórmulas

## Cómo atacar un problema

## Cuidado
```

- `notes` links to the [@caefisica](https://web.caefisica.workers.dev/apuntes/)
  notes. Each entry has a title and the part of the address after `/apuntes/`.
  If there are none, write `notes: {}`.
- The sheet is read beside the question and also on a phone. Put a long formula
  on its own line, and split it over several lines if needed.

## The formula sheet

`content/formulario.md` is the official 2017-2 sheet, with its misprints
corrected and listed at the top. Do not add formulas to it, so that people
practise with what they will have in the exam. Each `##` is a section that opens
on its own. An area's section has the exact name of the area, because a question
opens that section first.
