# Check a change

`bun run check` runs every check. The browser tests need
`bunx playwright install chromium-headless-shell` first.

`bun run look DIR /pruebas/2025-1/mc1a` takes screenshots at the three sizes, in
the light and dark themes. Add `!` to the end of the path to capture the
question already answered.

## Folders

The code in `src/` goes one way: a folder imports only from those above it.

| Folder                                | Holds                                                           |
| ------------------------------------- | --------------------------------------------------------------- |
| `content`                             | The papers, areas and topics that the build reads               |
| `practice`                            | The rules: marks, reviews, mock exams. Pure functions           |
| `sync`                                | What the browser and the server send each other                 |
| `store`                               | What the reader did, saved in the browser                       |
| `navigation`                          | The address of a question or a mock, and which question is next |
| `ui`                                  | Components that know nothing about the exam                     |
| `math`, `steps`                       | LaTeX as MathML, and whether a line follows from another        |
| `ink`                                 | The rows and blocks of a handwritten sheet                      |
| `spectrum`                            | The lines of light that show progress                           |
| `shell`, `theory`, `papers`           | The frame of a page, the theory, and the lists of an exam       |
| `sheet-file`                          | The PDF of each question with what was written on its sheet     |
| `transcript`                          | The rows of a sheet as typed formulas, to correct and check     |
| `question`, `mock`, `account`, `home` | One feature each                                                |
| `pages`                               | One file for each address. It reads the address and picks       |

`bun run lint` refuses any other import. The exact list is `MAY_IMPORT` in
[lint-structure.js](../scripts/lint-structure.js).

## Styles

Each component keeps its styles beside it, in `<component>.module.css`, and no
other file imports them. From outside, it only takes a `class` that places it or
a property that it reads, such as `--spectrum-height`. A page has no styles.
`bun run lint` checks both. `src/theme.css` and `src/areas.css` hold the colours
and sizes that everything shares.

## Icons

Icons come from [Tabler](https://tabler.io/icons), by name:
`import check from "tabler:check"`. The build puts only the imported ones in the
site ([build/icons.ts](../build/icons.ts)). An icon goes beside its text, and
stands alone only where there is no room for words. Those of the drawing tools
come with `@risinghq/ui`.

## Fonts

All text uses Inter. Formulas and the lettering of figures use caefisica Math,
the same font as the caefisica website. The three files in `src/fonts/` are
copies: `scripts/math-font.py` in the website's repository builds them. If a
character shows in another typeface, add it there, build the files again and copy
them here with the `unicode-range` of each one.

## Search and shared links

The build writes one HTML document for each address of the site, with its title,
description, preview image and text ([build/pages.ts](../build/pages.ts)). The
app replaces the text when it opens. The text shows only if the app takes more
than a second, or if the browser runs no scripts. An address without a document
answers 404.

The preview images are drawn in the build too, from the colours in
`src/areas.css` ([build/preview-image.ts](../build/preview-image.ts)). A question
shares the image of its paper.

Search engines are asked not to list the site: every document carries `noindex`.
To list it:

1. Add the permanent address to the same Worker, next to the old one, so that
   both open the same accounts. Add its `/cuenta` to both OAuth clients.
2. Set `ORIGIN` in [site.ts](../src/site.ts) to that address, and leave
   `OLD_ORIGIN` as it is. Every page with the site's header then says, at the old
   address only, that the site moved and how to take the progress along. What a
   browser saved stays with the old address, so list the site only after this.
3. Set `IS_LISTED` to `true`. The build then drops `noindex`, adds canonical
   addresses and writes `sitemap.xml`. The account and mock exam pages stay out.

## Deploys

A push to `master` deploys the site once its checks pass. Cloudflare's hosts
change version one by one for about a minute, and each has only the files of its
own version. A script in [index.html](../index.html) opens a page again, up to
12 times, while one of its files is missing. The files that did arrive stay in
the browser, so each try needs fewer. The service worker does not install while
the document and the files are of different versions.

## Progress

What someone does is a log of records ([records.ts](../src/practice/records.ts)).
A record is only ever added, never changed, and its id comes from what it says.
Two devices, two tabs or an account can therefore join their logs in any order,
any number of times, and end with the same one.

There are two kinds: an answer to a question, with the option and the values it
had, and a mock exam that was handed
in, with its answers, times and marks. A mock under way still changes, so
[mocks.ts](../src/store/mocks.ts) keeps it in `localStorage`, on its device
only. Handing it in adds the mock and an answer for each of its questions to the
log, and the local copy goes once the log has saved them.

[unfinished.ts](../src/store/unfinished.ts) keeps the parts marked in a written
problem the same way, until its last part adds the answer.

[visit.ts](../src/question/visit.ts) decides whether a question opens with its
last answer or anew. The browser's history holds what was answered or tried
again on a visit, so a reload changes nothing.

[log.ts](../src/store/log.ts) owns the log on a device, and is the only module
that touches the `euf-log` database:

- Pages read the log from memory. The first render waits for it to load.
- A new record shows at once and is saved behind. If the browser refuses, the
  page warns, keeps the record in memory and tries again with the next one.
- Each tab tells the others when it has saved, and they read the log again.
- `syncedIn` marks the records that the account already has. Its value is the
  `epoch` of the account, so the marks stop counting if the account is deleted.

[sync.ts](../src/store/sync.ts) trades records with the server. Signing in,
signing out and each sync hold the same lock, so only one of them runs at a time
across all tabs. When someone signs out or another person signs in, the records
leave the log. Those that the account still lacks are parked under its address
until that person returns.

[old-progress.ts](../src/store/old-progress.ts) brings in the answers that older
versions kept in `localStorage`, and deletes them there once they are saved.
`worker/practice.ts` converts an older account the first time it syncs.

Drawings are in the `euf` database, each with the time it last changed. They do
not sync: they are far larger than the records.

The account page saves everything in a browser to a file, and loads one, without
an account ([progress-file.ts](../src/practice/progress-file.ts) has the format). Loading joins
the records like a sync does. On a sheet with a drawing on both sides the newer
one stays, or the one in the browser when either has no date. A file with
anything the site cannot read is refused whole. A mock under way is not in it.

## Typed sheets

The "En limpio" panel turns the handwriting of a sheet into formulas and checks
their steps. Sheets of a mock exam do not have it. AI only reads the handwriting.
Code finds the rows, compares the readings and checks the steps.

1. The browser finds the rows of the sheet
   ([ink-rows.ts](../src/ink/ink-rows.ts)) and draws those that nobody has read
   in a numbered picture.
2. The Worker has two open models read the picture in Cloudflare Workers AI
   ([reader.ts](../worker/reader.ts)). It does not keep the picture.
3. The Worker compares both readings of each row without what only changes the
   look, such as spaces or fonts ([same-formula.ts](../src/math/same-formula.ts)).
   If they differ, or only one model answered, the row is in doubt.
4. The browser settles a doubt about only a capital of the same shape, such as
   `x` or `X`, by the letters of the question and of the settled rows
   ([capitals.ts](../src/transcript/capitals.ts)). The student settles the rest.
   The steps cannot be checked while a row is in doubt.
5. The browser keeps the LaTeX by the strokes of its row
   ([transcripts.ts](../src/store/transcripts.ts)), so only a row that changes is
   read again. It does not sync.

The check uses no AI ([check.ts](../src/steps/check.ts)). It gives numbers to the
letters and compares each line with the ones before. It reports a mistake only
when the numbers leave no doubt, and says when it cannot decide.

### Choice of models

We compared models on 119 formulas handwritten by people, from the MathWriting
excerpt. They are isolated and harder than the working of an exam.

| Model             | Right | Only capitals differ | Wrong |
| ----------------- | ----: | -------------------: | ----: |
| Claude Sonnet 5.6 |    70 |                    8 |    41 |
| Gemma 4 26B       |    58 |                    9 |    52 |
| Claude Haiku 5.5  |    47 |                   10 |    62 |
| Llama 4 Scout     |    46 |                   10 |    63 |
| Qwen 3.8 27B      |    42 |                    7 |    70 |
| Mistral Small 3.1 |    21 |                    6 |    92 |

No model is good enough alone, so a second one shows where the first may be
wrong. By the stricter rule of the Worker, Gemma misread 66 rows, and comparing
it with Llama marked 58 of them. It also marked 22 that Gemma had right. Qwen and
Mistral as the second model left fewer rows settled.

### Limits

A picture costs about 35 neurons, and Workers AI gives 10,000 a day for free. On
the free plan it refuses more, so reading cannot produce a bill.
[reading-ledger.ts](../worker/reading-ledger.ts) counts the pictures of each
account and network, and the neurons of the whole site, by UTC day:

- an account has `DAILY_PICTURES`, or `NEW_ACCOUNT_PICTURES` until it has
  `SEASONED_ANSWERS` records
- a network has `NETWORK_PICTURES`, for a person with many accounts
- the site has `DAILY_NEURONS`, in `wrangler.toml`

Deleting an account does not reset its count. The ledger keeps 30 days under
digests, without addresses. To find who uses the most, open the `ReadingLedger`
object named `site` in Data Studio, in the Cloudflare dashboard, and run:

```sql
SELECT payer, sum(pictures) AS pictures FROM use GROUP BY payer ORDER BY pictures DESC
```

To block an account, put what follows `account:` in the `BLOCKED_READERS` secret,
with a space between accounts. It can still practise and sync.

## Accounts

An account is an email address that Google or GitHub has already verified. The
same address on both opens the same account. `worker/` stores each account's
records in Cloudflare. The server does not store the address. It exists only in
a signed browser cookie, and the records are stored under its SHA-256.

The Worker needs these secrets, set with `wrangler secret put`:

- `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`
- `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET`
- `SESSION_SECRET`: random text that signs the cookies. If you change it,
  everyone has to sign in again, but nobody loses anything.

Both OAuth clients have `https://euf.caefisica.workers.dev/cuenta` registered as
their redirect address.

The tests use a fake Google and GitHub (`tests/providers.ts`) and a fake AI
(`tests/fake-ai/`). To sign in
for real on your computer, create your own clients with the address
`http://localhost:5173/cuenta` and put the secrets in `.env`. Run
`bun run build` once, then `bun run dev:api` in one terminal and `bun run dev`
in another. The data stays in `.wrangler/`.
