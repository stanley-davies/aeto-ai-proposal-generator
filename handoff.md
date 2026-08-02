# Aeto — landing page handoff

## What this is

A single-page validation landing site for **Aeto** (aeto.ai), an AI proposal generator for freelance software developers. The product does not exist yet; this page's only job is to convert a visitor into one of two things: a waitlist signup (writes to Supabase) or a Founding Member pre-order (Stripe Payment Link). There is no application here, no authentication, no database reads — one static HTML page, one form, one Stripe link. Design language is "the terminal, the git diff, and the man page, rendered on paper": light warm-white background, JetBrains Mono for everything except body prose, 2px ink borders, git-diff green and red used only inside the diff artifact.

## Stack, and why

| Choice | Why |
|---|---|
| **Next.js 15, App Router, `output: "export"`** | The page has no request-time data, no auth, no route handlers. A static export is a folder of files — nothing to run, nothing to break on Cloudflare. |
| **No `@cloudflare/next-on-pages`** | That adapter exists to run SSR and route handlers on Workers. We have neither. Adding it would buy a build step and an edge runtime for zero benefit. |
| **Tailwind v4** | CSS-first config — tokens live in `@theme` inside `app/globals.css`, so there is no `tailwind.config.js`. |
| **`next/font/google`** | Self-hosted fonts, zero layout shift, no request to Google at runtime. |
| **`@supabase/supabase-js`** | Only runtime dependency. Dynamically imported inside the form's submit handler, so it is **not** in the first-load bundle — it downloads only when someone actually submits. |

## Local development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export -> ./out
npm run serve    # serve the built ./out on :3000
```

Node 24 / npm 11 were used. No other tooling required.

## Cloudflare Pages deploy

The domain is already on Cloudflare. In the Pages project settings:

| Setting | Value |
|---|---|
| Framework preset | **None** (do *not* pick "Next.js" — that preset assumes the Workers runtime) |
| Build command | `npm run build` |
| Build output directory | `out` |
| Node version | `20` or higher (set `NODE_VERSION=20` in the environment variables if the default is older) |
| Root directory | *(leave blank)* |

Connecting the domain: Pages project → **Custom domains** → add `aeto.ai` and `www.aeto.ai`. Because the zone is already on Cloudflare, the CNAME records are created automatically and the certificate provisions in a few minutes. No `wrangler.toml` is needed for a static Pages deploy; there is no Worker.

To deploy from a laptop instead of git: `npx wrangler pages deploy out --project-name=aeto`.

## Environment variables

Set these in Cloudflare Pages → Settings → Environment variables (both Production and Preview), and in a local `.env.local` for development. **Names only — never commit values.**

```
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
```

Both are `NEXT_PUBLIC_` on purpose: this is a static site, the form runs in the browser, and the anon key is designed to be public. It is safe *because* of the RLS policy below — the key can insert rows and cannot read them.

Because the build inlines these at compile time, **changing them requires a redeploy**, not just a settings save.

If the variables are missing, the form fails gracefully: it shows an inline error telling the visitor to email `hello@aeto.ai`. It does not crash the page.

## Supabase schema

Run once in the Supabase SQL editor:

```sql
create table waitlist (
  id         uuid primary key default gen_random_uuid(),
  email      text not null unique,
  builds     text not null,
  created_at timestamptz default now()
);

alter table waitlist enable row level security;

-- Insert-only for the public anon key. There is deliberately no select policy,
-- so the key shipped in the bundle can add signups but cannot read the list.
create policy "anon can insert" on waitlist
  for insert to anon with check (true);
```

`builds` holds the dropdown value: `Web apps`, `Mobile apps`, `E-commerce`, `APIs & backend`, or `A bit of everything`.

Duplicate-email inserts return Postgres error `23505`; the form treats that as success (they are already on the list) rather than showing an error.

Read the signups from the Supabase dashboard, or with the **service-role** key from somewhere private — never from this page.

## Stripe

The Founding Member button links to a constant, not an integration:

```
lib/constants.ts  ->  STRIPE_PAYMENT_LINK
```

It currently holds `https://buy.stripe.com/test_PLACEHOLDER`. Create a $29/mo recurring Payment Link in the Stripe dashboard, paste the URL into that constant, redeploy. There is no Stripe SDK, no webhook, no server code.

## Project layout

```
app/layout.tsx           fonts, metadata, the data-analytics stub
app/page.tsx             every section; all server components
app/globals.css          @theme design tokens + component classes
components/diff-demo.tsx     "use client" — hero: tabs, command line, diff card
components/waitlist-form.tsx "use client" — email + dropdown -> Supabase
lib/diffs.ts             the three tab datasets (web / mobile / e-commerce)
lib/supabase.ts          lazy client factory
lib/constants.ts         STRIPE_PAYMENT_LINK
next.config.ts           output: "export"
scripts/preload-fonts.mjs  postbuild: injects <link rel="preload"> for the fonts
```

`npm run build` is `next build && node scripts/preload-fonts.mjs`. The second step exists because `next/font` does not emit font preload links under `output: "export"`; the script reads the built CSS, finds the two preload-marked `.woff2` files, and injects the links into every exported HTML file. It cut FCP from 1.2 s to 0.8 s and TBT from 150 ms to 80 ms. If it ever finds no fonts it throws, so a silent regression fails the build rather than shipping slow.

Three client-side islands and no more: the diff tabs, the waitlist form, and the FAQ (native `<details>`, zero JavaScript). Everything else is a server component that ships no JS.

## Design constraints worth knowing before you edit

These are not preferences; breaking them is what makes the page look generic.

- **Diff red (`#C93C2E`) appears only inside the diff card**, on `-` lines. Nowhere else — not on errors, not on badges. Form errors are ink.
- **Marker yellow is used exactly three times** on the whole page: `three unbillable hours` (problem section), `developer proposals` (objection), `less than twenty minutes` (value breakdown). A fourth dilutes all three.
- **The flat offset shadow (`5px 5px 0`) is used exactly twice**: the hero diff card and the Founding pricing panel.
- **One blinking cursor**, at the end of the hero command line. It is drawn in CSS (`.cursor`), not typed as `▊`, because that glyph isn't in the font's latin subset.
- **Archivo appears only in body prose.** Everything else — headings, labels, prices, buttons, nav, footer, diff — is JetBrains Mono. This rule is the identity of the page.
- **Every code-like string must be genuinely valid.** `git diff --no-index a b` is a real command; the `---`/`+++`/`@@ -1,3 +1,5 @@` headers are real unified-diff format, and the hunk counts in `lib/diffs.ts` are computed from the actual line counts. If you add a tab, don't hand-write the header — `build()` derives it.
- No animation libraries. CSS transitions only, and everything motion-related sits inside `@media (prefers-reduced-motion: no-preference)`.
- Zero image files ship. The logo is `figlet aeto` output in a `<pre>`; the window dots are CSS circles; the favicon is an inline SVG data URI declared in `app/layout.tsx`, not a file.
- **The diff row tints are capped at 4–6%.** Any heavier and `#C93C2E` on the tinted row drops below the 4.5:1 contrast floor and the accessibility score falls off 100. If you darken the tint, re-check contrast.
- The `<pre>` logo needs `leading` of at least ~1.3 at 10 px. Tighter and the underscores of one row touch the row below, which turns the ASCII art into mush.

## Measured, not assumed

From `npm run build` and the export in `out/`:

- **First-load JS: 105 kB gzipped** (Next reports gzipped figures — verified by gzipping the chunks by hand: the file it labels `46.4 kB` gzips to 46,664 bytes). Of that, **102 kB is the Next 15 App Router + React 19 runtime** and **2.76 kB is this page's own code**. See "Known limitations".
- **CSS: 4.8 kB gzipped** (18.5 kB raw).
- **Image files shipped: zero.**
- **Font files: 9 in `out/_next/static/media/`, of which a Latin-alphabet reader downloads exactly 2** (JetBrains Mono latin, 31 kB; Archivo latin, 14.6 kB). The other seven are Cyrillic / Greek / Vietnamese / Latin-Extended slices that `next/font` writes to disk but that no browser requests, because each is gated behind a `unicode-range` this page never uses. See "Known limitations".
- Supabase-js is confirmed absent from the first-load chunks and sits in a lazy chunk loaded on form submit.

Lighthouse, mobile, simulated slow 4G, run against the built `out/` (headless Chrome 151):

| Category | Score |
|---|---|
| Performance | **99** |
| Accessibility | **100** |
| Best practices | **100** |
| SEO | **100** |

| Metric | Value |
|---|---|
| First Contentful Paint | 0.8 s |
| Speed Index | 0.8 s |
| Largest Contentful Paint | 2.0 s |
| Total Blocking Time | 70 ms |
| Cumulative Layout Shift | 0 |

Also verified in a real browser: all three diff tabs swap and the hero command filename tracks them; exactly one `<h1>`; the ASCII logo is `aria-hidden` with an `sr-only` "Aeto — home" link beside it; all 22 tab stops reachable in document order with a visible 2 px focus ring; the cursor's `animation-name` is `blink` normally and `none` under `prefers-reduced-motion: reduce`; diff red appears on no element outside the diff panel; exactly three `<mark>` highlights exist. At 360 px the document does not scroll horizontally — the diff card and the command line scroll inside their own containers.

To reproduce: `npm run build`, `npm run serve`, then point Lighthouse at `http://localhost:3000/`.

## Known limitations

1. **First-load JS is 105 kB gzipped, against a 90 kB target.** This is not fixable while the page is a Next App Router app: a Next 15 route containing any client component ships ~102 kB of React + router runtime before your own code. The page's own contribution is 2.76 kB. Closing the gap means changing the framework, not the page — a plain HTML file with ~40 lines of vanilla JS for the tabs and the form would ship near-zero JS and render identically. Flagged rather than hidden.
2. **Nine font files land in the output, not three.** `next/font` writes every `unicode-range` slice Google offers even when only `latin` is requested; the `subsets` option controls which are *preloaded*, not which are downloaded. Real-world cost is the 2 files a browser actually fetches. To make the on-disk count literally match, drop `next/font`, commit those two `.woff2` files to `public/fonts/`, and declare two `@font-face` rules by hand.
3. **LCP measures 2.0 s against a 1.5 s target.** This is the same root cause as (1) and not a content problem: FCP is 0.8 s and CLS is 0, so the page is *visible* fast. Under Lighthouse's simulated slow-4G, the largest text block's paint is gated behind the ~105 kB JS dependency graph. Tested and rejected as fixes: font preloading (helped FCP a lot, LCP not at all) and `font-display: optional` on the prose font (LCP 2.0 s → 2.1 s, i.e. noise, and it costs slow users the real typeface — reverted). The lever that would actually work is shipping less framework.
4. **The `✓` in the receipt line renders in the system fallback font**, since U+2713 is outside the Latin subset Google slices. It is one small green glyph; if the mismatch ever bothers you, replace it with `[ok]`. Note the `->` in "See what's included" is deliberately typed as ASCII — JetBrains Mono's ligature draws it as a true arrow, so it stays in the page's own typeface.
5. **No spam protection on the form.** Anyone can POST to the insert-only endpoint. Fine for a validation page; if it gets abused, add Cloudflare Turnstile, which needs a server check and therefore a Pages Function — the first thing on this site that would need one.
6. **No analytics wired up.** There is a `data-analytics` comment stub in `app/layout.tsx`.
7. **No tests.** It is a static marketing page with one form; the build is the check.

## Next steps

1. Create the Supabase project, run the schema above, add the two env vars in Cloudflare Pages.
2. Create the real Stripe Payment Link and replace `STRIPE_PAYMENT_LINK` in `lib/constants.ts`.
3. Point `aeto.ai` at the Pages project and verify the certificate.
4. Add an analytics snippet at the stub in `app/layout.tsx` (Cloudflare Web Analytics is the zero-JS option and fits the performance budget).
5. Submit a test signup end to end and confirm the row lands in Supabase.
6. Optional: add `app/opengraph-image.tsx` if you want a share card — note that this would be the first image on the site, so generate it at build time rather than shipping a file.
7. If the waitlist converts, the real product is a separate app with its own auth. Keep it out of this repo; this page must stay static.
