# Check a change

`bun run check` runs every check. The browser tests need
`bunx playwright install chromium-headless-shell` first.

`bun run look DIR /pruebas/2025-1/mc1a` takes screenshots at the three sizes, in
the light and dark themes. Add `!` to the end of the path to capture the
question already answered.

## Styles

Each component in `src/parts/` keeps its styles beside it, in
`<component>.module.css`, and no other file imports them. From outside, it only
takes a `class` that places it or a property that it reads, such as
`--spectrum-height`. A page puts components together and has no styles beyond its
own layout. `src/theme.css` and `src/areas.css` hold the colours and sizes that
everything shares.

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

1. Move the site to its permanent address. Answers and drawings saved in a
   browser stay with the old address, so list the site only after the move.
2. Set `ORIGIN` in [build/site.ts](../build/site.ts) to that address, and add its
   `/cuenta` to both OAuth clients.
3. Set `IS_LISTED` to `true`. The build then drops `noindex`, adds canonical
   addresses and writes `sitemap.xml`. The account and mock exam pages stay out.

## Accounts

An account is an email address that Google or GitHub has already verified. The
same address on both opens the same account. `worker/` stores each account's
attempts in Cloudflare, and pages use them through `src/store/sync.ts`. The
server does not store the address. It exists only in a signed browser cookie,
and the attempts are stored under its SHA-256.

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
