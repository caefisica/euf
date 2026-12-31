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
| `spectrum`                            | The lines of light that show progress                           |
| `shell`, `theory`, `papers`           | The frame of a page, the theory, and the lists of an exam       |
| `sheet-file`                          | The PDF of what was written on the sheets                       |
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

There are two kinds: an answer to a question, and a mock exam that was handed
in, with its answers, times and marks. A mock under way still changes, so
[mocks.ts](../src/store/mocks.ts) keeps it in `localStorage`, on its device
only. Handing it in adds the mock and an answer for each of its questions to the
log, and the local copy goes once the log has saved them.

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

The tests use a fake Google and a fake GitHub (`tests/providers.ts`). To sign in
for real on your computer, create your own clients with the address
`http://localhost:5173/cuenta` and put the secrets in `.env`. Run
`bun run build` once, then `bun run dev:api` in one terminal and `bun run dev`
in another. The data stays in `.wrangler/`.
