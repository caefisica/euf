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

All text uses Archivo. Formulas and the lettering of figures use caefisica Math,
the same font as the caefisica website. The three files in `src/fonts/` are
copies: `scripts/math-font.py` in the website's repository builds them. If a
character shows in another typeface, add it there, build the files again and copy
them here with the `unicode-range` of each one.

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
