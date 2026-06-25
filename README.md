# Gokul Sweets — Website

A six-page Next.js site for Gokul Sweets, Padrauna:

| Page | Route | Why it exists |
|---|---|---|
| Home | `/` | The cinematic, editorial landing page — first impression, brand storytelling |
| Menu | `/menu` | Full browsable menu, styled after the Sattvik app screenshot you shared |
| Bulk & Festival Orders | `/bulk-orders` | Festival gifting, weddings, corporate orders — captures an entirely different (and high-value) intent than casual menu browsing |
| About | `/about` | The deeper founding story, timeline, and values — not a repeat of the homepage's short version |
| Visit Us | `/visit` | A fast utility page with embedded map, hours, and contact — for people who just want the address |
| FAQ | `/faq` | Common questions, with FAQPage schema for AI/Google search visibility |

All six pull from **one folder** — `lib/data/` — so editing content never means touching component code. See section 7 for the full reasoning behind why these specific pages exist (and which ones I deliberately did *not* build).

---

## 0. Dependency & file-structure audit (read this first)

This project went through a full audit after the initial build. Here's exactly what changed and why — worth knowing before you touch anything:

| Package | Was | Now | Why |
|---|---|---|---|
| `next` | 14.2.3 | **16.2.9** | Next.js 14 reached End of Life in October 2025 — no more security patches. A real security release shipped as recently as May 2026 (13 advisories). This was the most important fix in this audit. |
| `react` / `react-dom` | ^18 | **^19.2.7** | Required by Next.js 16. |
| `framer-motion` | ^11.1.7 | **`motion` ^12.40.0** | Framer Motion was renamed to Motion in 2025 and moved to a new package. Same API, every `from 'framer-motion'` import is now `from 'motion/react'`. |
| `lucide-react` | ^0.383.0 | **^1.21.0** | Crossed into a new major version. One real breaking change caught and fixed (see below). |
| `tailwindcss` | ^3.4.3 | **^4.3.1** | v4 is the current major. Config moved from `tailwind.config.js` to a CSS-first `@theme` block — see section 5a. |
| `eslint` | — (none) | **^9.39.4** | Added. Deliberately *not* 10.x — see the note below. |
| `eslint-config-next` | — (none) | **^16.2.9** | Added, matching the Next.js version. |

**Two real breaking changes were caught and fixed, not just papered over:**

1. **lucide-react 1.x removed the `Instagram` icon** (brand/logo icons were dropped from the general icon set). Fixed by hand-coding a small inline SVG in `Footer.jsx` — the same pattern already used for the WhatsApp icon in `Reservations.jsx`, so there's no dependency on any icon library for brand glyphs.
2. **ESLint 10.x currently crashes** when used with `eslint-config-next` (a confirmed, still-open upstream bug in `typescript-eslint`'s scope manager — not something fixable from this project). The fix was deliberately pinning to the latest **9.x** line instead of blindly taking the newest major. Newest isn't always correct; this is a case where the one-version-back release is the one that actually works.

**File extensions now follow the convention you asked about:** every file that renders JSX is `.jsx` (all of `app/` except `sitemap.js`/`robots.js`, and all of `components/`). Every file that's pure logic or data — everything in `lib/`, plus `next.config.js`, `postcss.config.js`, `eslint.config.mjs` — stays `.js`/`.mjs`. `sitemap.js` and `robots.js` stay `.js` deliberately: they return plain data objects, not markup, so `.jsx` would be inaccurate even though they live in `app/`.

**One thing flagged, not fixed, because it isn't fixable here:** `npm audit` reports a moderate PostCSS advisory, but it's inside Next.js's own internally-bundled copy of PostCSS (a separate, pinned installation Next.js ships for its own build tooling — unrelated to the PostCSS your `postcss.config.js` actually runs). It's present even in the latest Next.js 16.2.9 patch, isn't exploitable here (this is a static site with no untrusted CSS input), and `npm audit fix --force`'s suggested "fix" is to downgrade Next.js to version 9 — obviously wrong. Nothing to do here but wait for Vercel to bump their internal pin.

To verify any of this yourself: `npm run lint` (clean) and `npm run build` (all 9 routes generate) both pass as of this audit.

---

## 1. Run it locally

**Requires Node.js 20.9 or newer** (Next.js 16's minimum). Check yours with `node -v`.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Routes: `/`, `/menu`, `/bulk-orders`, `/about`, `/visit`, `/faq`.

To build for production:
```bash
npm run build
npm run start
```

To check code quality (no errors as of this audit):
```bash
npm run lint
```

---

## 2. The ONLY place you need to edit for content: `lib/data/`

Everything visible on the site lives in this folder, split by topic so no single file gets unwieldy:

| File | What it controls |
|---|---|
| `lib/data/restaurant.js` | Name, address, phone, hours, WhatsApp, the homepage's short story |
| `lib/data/menu.js` | Signature dishes, menu categories, every menu item and price |
| `lib/data/bulkOrders.js` | Occasion tiles, gift packages, the "how it works" steps on `/bulk-orders` |
| `lib/data/about.js` | The full founding story, timeline, founder's note, values |
| `lib/data/faqs.js` | Every FAQ question and answer, grouped by category |
| `lib/data/testimonials.js` | Real customer testimonials (currently empty — see section 8) |
| `lib/data/gallery.js` | The 6 photos in the homepage's bento grid |
| `lib/data/index.js` | Just re-exports everything — you won't need to touch this |
| `lib/navigation.js` | The nav links shown in the Navbar and Footer (one shared list) |

**To change a price:** find the item in `menuItems` (in `menu.js`), edit `price`.
**To add a bulk-order occasion:** add an entry to `occasions` in `bulkOrders.js`.
**To add an FAQ:** add a `{ q, a }` entry to the right category in `faqs.js` — it automatically appears on `/faq` *and* in the FAQPage schema (see section 6).
**To swap a photo:** replace the `image` URL anywhere — Unsplash, your own hosted photos, Supabase storage, all work the same way.

You will not need to touch any `.js` file inside `components/` to update content.

---

## 3. Replacing placeholder photos with real Gokul Sweets photos

Every image right now is an Unsplash placeholder. Replace them by:

1. Drop your photos into the `public/` folder (e.g. `public/gulab-jamun.jpg`)
2. In the relevant `lib/data/*.js` file, change the URL: `image: '/gulab-jamun.jpg'`
3. Next.js's `<Image>` component automatically optimizes, resizes, and lazy-loads it

Recommended shot list, in priority order: hero (wide interior/counter shot with depth), gulab jamun close-up, kaju katli close-up, aloo tikki chaat close-up, shop-front shot, one "making sweets" action shot, one gift-box/festival presentation shot for `/bulk-orders`.

---

## 4. File structure (what does what)

Convention: **`.jsx`** for any file that renders markup, **`.js`** for pure logic or data (everything in `lib/`, plus the three root config files). `app/sitemap.js` and `app/robots.js` are the one exception inside `app/` — they return plain data objects, not JSX, so `.js` is correct for them even though their siblings are `.jsx`.

```
app/
  layout.jsx             → fonts, metadata, mounts CustomCursor + LocalBusiness schema globally
  page.jsx               → assembles the LANDING PAGE
  sitemap.js             → auto-generates sitemap.xml for all 6 routes (plain data, not JSX → .js)
  robots.js              → auto-generates robots.txt (plain data, not JSX → .js)
  globals.css            → Tailwind v4 import + @theme config + custom utilities (see section 5a)
  menu/page.jsx          → MENU PAGE (+ Menu schema)
  bulk-orders/page.jsx   → BULK & FESTIVAL ORDERS PAGE
  about/page.jsx         → ABOUT PAGE
  visit/page.jsx         → VISIT US PAGE
  faq/page.jsx           → FAQ PAGE (+ FAQPage schema)

components/
  Loader.jsx             → first-visit-only loading screen (sessionStorage)
  Navbar.jsx             → shared navbar — transparent-over-dark on homepage only, solid everywhere else
  Hero.jsx               → landing page hero (60/40 split, parallax image)
  OpeningStatement.jsx   → dark "philosophical statement" section
  SignatureDishes.jsx    → editorial 3-dish showcase
  Story.jsx              → homepage's SHORT story section (full version lives on /about)
  MenuPreview.jsx        → dark embedded menu teaser on the landing page
  Gallery.jsx            → bento-grid photo gallery
  Testimonials.jsx       → honest reviews section — see section 8, this one matters
  Reservations.jsx       → reusable WhatsApp + Call CTA (accepts props — used on 4 different pages with different copy)
  Footer.jsx             → shared footer
  CustomCursor.jsx       → desktop-only custom cursor
  JsonLd.jsx             → renders any JSON-LD schema object as a <script> tag

  menu/
    MenuHero.jsx, MenuGrid.jsx

  bulk-orders/
    BulkOrdersHero.jsx, OccasionGrid.jsx, GiftPackages.jsx, HowItWorks.jsx

  about/
    AboutHero.jsx, FounderNote.jsx, Timeline.jsx, Philosophy.jsx

  visit/
    VisitHero.jsx, MapEmbed.jsx, VisitDetails.jsx

  faq/
    FaqHero.jsx, FaqAccordion.jsx

lib/
  data/                  → ALL content, split by topic (see section 2) — pure data, .js
  navigation.js          → shared nav links for Navbar + Footer
  schema.js              → generates JSON-LD from the same data files — edit data, schema follows automatically

eslint.config.mjs        → lint rules (flat config — the current standard, no .eslintrc)
next.config.js           → Unsplash image domain allowlist
postcss.config.js        → Tailwind v4's PostCSS plugin
```

---

## 5. Design decisions & why

**JavaScript, not TypeScript.** The master prompt specified TypeScript; I built in plain JavaScript to match your existing Next.js stack.

**Two distinct visual languages, one shared design system.** The homepage is cinematic/dark (grain texture, parallax, word-by-word reveals). `/menu` is closer to the Sattvik screenshot's clean ivory list layout. `/bulk-orders`, `/about`, `/visit`, and `/faq` use the same ivory/warm-black/terracotta palette and Cormorant+DM Sans+DM Mono type system as everything else, so the site reads as one brand across 6 pages, not a homepage with bolted-on utility pages.

**`Reservations.js` is one component, reused four times with different copy.** Instead of building four separate "contact us" sections, it accepts `overline`, `heading`, `subtext`, `whatsappMessage`, and `showDetailsRow` props — each defaulting to the original homepage copy, so nothing broke when I made it reusable. This is what "great file structure" actually looks like in practice: one component, four contexts, zero duplication.

**The navbar is solid-by-default on every page except the homepage.** Only the homepage has a full-bleed dark hero image that needs a transparent-then-solid navbar transition; every other page opens straight onto an ivory background, so it gets a solid navbar from the first frame — no flash of white text on white background.

**No cart anywhere**, per your call. Every "buy" moment on the site — menu items, gift packages, bulk orders — ends in a WhatsApp message, not a checkout flow.

**The loader only shows once per browser session** (via `sessionStorage`), so visitors navigating between pages aren't stuck watching the same intro animation repeatedly.

---

## 5a. Tailwind v4: there is no more `tailwind.config.js`

This is the one change that affects how you'll customize the site going forward, so it's worth its own section. Tailwind v4 moved theme configuration from a JavaScript file into CSS itself, via an `@theme` block at the top of `app/globals.css`. There is no `tailwind.config.js` in this project anymore — it's been deleted on purpose, not lost by accident.

**To change a color, font, or spacing value, edit `app/globals.css`, not a config file:**

```css
@theme {
  --color-accent: #C07A45;       /* used as bg-accent, text-accent, border-accent, etc. */
  --font-display: var(--font-display-family), Georgia, serif;
  --tracking-ultra: 0.4em;       /* used as tracking-ultra */
  --spacing-section: 120px;      /* used as p-section, py-section, etc. */
}
```

Every custom color, font, spacing, and easing curve from the old config lives here now, just renamed to the `--color-*` / `--font-*` / `--spacing-*` / `--tracking-*` / `--ease-*` naming convention Tailwind v4 expects. The custom utility classes that used to sit in a `@layer utilities` block in the old `globals.css` (`.grain-texture`, `.scrollbar-hide`, `.hover-underline`) are still there, unchanged.

One subtlety if you ever touch the font setup in `app/layout.jsx`: the `variable` names passed to `next/font/google` are `--font-display-family` / `--font-body-family` / `--font-mono-family` (with `-family` suffix), not `--font-display` etc. That's deliberate — Tailwind v4's `@theme` block defines its *own* `--font-display` variable that *references* the `next/font`-provided one. Naming both the same thing would create a circular reference.

---

## 6. Why these specific pages, and the SEO layer underneath them

The full reasoning is in our conversation, but the short version: every page added serves a search intent the homepage and menu page structurally couldn't. `/bulk-orders` exists because festival and corporate gifting is a real, distinct revenue stream for mithai shops — sources point to it being a meaningful share of annual revenue with massive surges around Diwali/wedding season specifically. `/about`, `/visit`, and `/faq` round out what every local-business SEO guide treats as the baseline pages a site needs at minimum.

Underneath all of this, there's now an invisible layer that matters more than any single page: **JSON-LD structured data** (`lib/schema.js`), which tells Google *and* AI search tools (ChatGPT, Gemini, Perplexity) exactly what kind of business this is, what's on the menu, and what the FAQs are — without them having to guess from page text. This is genuinely one of the highest-leverage things on the whole site for 2026-era search, and it auto-updates whenever you edit `lib/data/*.js`, since the schema generators read from the same files.

`app/sitemap.js` and `app/robots.js` are also new — Next.js auto-generates `sitemap.xml` and `robots.txt` from these, listing all 6 routes for search engines to crawl.

**One thing to do before going live:** open `lib/data/restaurant.js` and update `siteUrl` from the placeholder `https://gokulsweets.in` to your real domain — it feeds both the sitemap and the schema.

---

## 7. Two honesty notes — read these before publishing

**Testimonials are intentionally empty.** `lib/data/testimonials.js` has an empty `testimonials` array on purpose. Gokul Sweets' real Google listing currently shows one review — inventing fake customer names and quotes to fill out a "what people say" section would be a fake-review problem, not a placeholder-content problem, and could create real liability for a real business. Instead, `components/Testimonials.js` shows an honest "we have one review so far, be the next one" message with your real Google rating, and automatically upgrades to a proper card grid the moment you add real entries to that array. Don't fill it with invented quotes — wait for real ones, or politely ask happy customers for a line you can use with their name.

**Historical dates and the founding story are placeholder narrative, not verified fact.** "1998," the "25 years," and the timeline milestones in `lib/data/about.js` were built around the founding-story thread established early in this build (one kitchen, one gulab jamun recipe, Subhash Chowk) to give the site a consistent, specific voice — they were never confirmed with the actual shop owner. Verify the real founding year and milestones before this goes live; swapping them is a five-minute edit in `lib/data/about.js` and `lib/data/restaurant.js`, but publishing invented history as fact is the kind of small thing that can embarrass a real client if a regular customer reads it and the dates don't match what they remember.

---

## 8. Things you'll likely want to change first

1. **Real menu data** — the 19 items in `lib/data/menu.js` are realistic placeholders; swap in actual prices and dish names.
2. **The two honesty-note items above** — testimonials and founding history.
3. **WhatsApp pre-filled messages** — each page's `Reservations` call has its own `whatsappMessage` prop; the occasion tiles on `/bulk-orders` have their own in `lib/data/bulkOrders.js`.
4. **`siteUrl`** in `lib/data/restaurant.js` — needed for the sitemap and schema to be accurate.
5. **Instagram handle** — `restaurant.instagram` is `null` (hidden everywhere). Set it to make the icon appear in the footer.
6. **Google Maps** — `restaurant.googleMapsUrl` is a generic search URL; replace with your exact share link, and `restaurant.mapEmbedQuery` feeds the embedded map on `/visit`.

---

## 9. Deployment

This is a standard Next.js App Router project — it deploys to Vercel with zero config:

```bash
npx vercel
```

Or connect the GitHub repo to Vercel's dashboard for auto-deploys on every push.
