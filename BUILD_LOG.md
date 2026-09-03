# Build Log — Session 2026-08-01

This log exists so a fresh Claude Code session (no memory of the conversation that produced it) can pick up this project with full context. Read this before making further changes — several decisions here were judgment calls the user hasn't explicitly confirmed; they're flagged below.

Site: **The Aviator's Keep** — Next.js 16 (Turbopack) e-commerce site selling hand-assembled aviation shadow-box frames, Dubai-based. Brand colors: black `#000000`, yellow `#f5c518` (`--color-primary`), deep yellow `#d9ae00` (`--color-primary-deep`). WhatsApp is the primary conversion channel throughout (checkout, customization, corporate enquiries all hand off to WhatsApp).

---

## New dependencies added this session

- `react-icons` (^5.7.0) — Simple Icons brand marks for the airline logo loop
- `lenis` (^1.3.25) — smooth-scroll engine used by the ScrollStack component
- `gsap` was already present (used by PillNav, MagicBento, InfiniteMenu)
- `motion` / `framer-motion` were already present

**Removed** during this session: `three` (was added for a GhostCursor cursor-trail effect, then the user asked to remove that effect entirely — the dependency was removed too since nothing else used it). `playwright` was installed `--no-save` repeatedly purely for the agent's own manual QA screenshots during this session and uninstalled each time — it is **not** a project dependency; reinstall with `npm install --no-save playwright` if you need to drive the app with a headless browser again (see "Testing methodology" below).

---

## New files

### Ported React Bits components (all under `components/`, plain `.jsx` + sibling `.css`, following the pre-existing pattern of `InfiniteMenu.jsx`/`MagicBento.tsx`/`Stack.tsx`)

- **`LogoLoop.jsx` / `.css` / `.d.ts`** — infinite horizontal marquee. The `.d.ts` sibling exists because `next/dynamic()` couldn't infer props from the plain-JS component (same fix pattern as the pre-existing `InfiniteMenu.d.ts`). **Bug fixed in the ported CSS**: the original React Bits source is missing `overflow: hidden` on `.logoloop`, which let the wide inner track blow out the whole page's horizontal width — added it back. Also added a global `overflow-x: hidden` on `html, body` in `globals.css` as a defensive backstop against any future marquee-style component doing the same thing.
- **`PillNav.jsx` / `.css`** — GSAP pill-shaped nav bar. Ported with `react-router-dom`'s `Link`/`to` swapped for `next/link`'s `Link`/`href`. `logo` prop is optional (skips rendering the logo bubble) since the site now renders its own logo circle outside PillNav. Active-tab indicator dot is hardcoded to brand yellow `#f5c518` (not `var(--base)`) per user request to "use our colors."
- **`ScrollStack.jsx` / `.css`** — scroll-driven stacking cards (used by `HowItWorks.tsx`). CSS padding/height tuned down from the original demo defaults (which assumed a full-viewport takeover) to fit as a normal embedded homepage section.
- **`Stepper.jsx` / `.css`** — step wizard (used by the corporate lead form). Colors reskinned from React Bits' default purple `#5227FF` to brand black/yellow.

### New site components

- **`components/home/AirlineLoop.tsx`** — wraps `LogoLoop` with the airline marks. Logos-only (no text, per latest request), separated by middle-dots. Default color = `var(--color-primary-deep)`, hovers to that specific airline's `accent` hex (each product's `accent` field, e.g. Emirates `#D71921`). Icon source: `react-icons/si` (`SiEmirates`, `SiEtihadairways`, `SiSaudia`, `SiLufthansa`, `SiBritishairways`, `SiAirindia`) where a real brand mark exists; falls back to `Icon name="plane"` for Air Arabia and flydubai (no Simple Icons entry). **Concorde maps to `SiBritishairways`** — Concorde isn't an airline brand, but every Concorde piece we sell is the British Airways heritage livery, so it uses BA's mark rather than the generic plane fallback.
- **`components/home/HowItWorks.tsx`** — new homepage section (last, directly above the global Footer) using `ScrollStack` to walk through the order flow: pick frame → add to cart → confirm on WhatsApp → pay deposit → receive proof photos → pay balance → ships. Dollar amounts are derived from `SITE.standardPriceAED` / `SITE.customizationAddOnAED` / `SITE.depositAED` in `data/site.ts`, not hardcoded.
- **`lib/cart-fly-context.tsx`** — `CartFlyProvider` + `useCartFly()`. Provides `cartIconRef` (attached to the header's cart icon) and `flyToCart(imageSrc, fromElement)`. On call: animates a cloned product image from `fromElement`'s bounding box to the cart icon's position (framer-motion, ~0.65s), then on arrival triggers a small hand-rolled confetti burst (14 colored `<span>`s radiating outward, brand colors) and bumps `pulseKey` so the header can play a scale-bounce on the cart icon. Mounted in `app/layout.tsx` inside `CartProvider`, wrapping `Header` + `main` + `Footer`.

---

## Modified files — what changed and why

- **`app/layout.tsx`** — added `suppressHydrationWarning` on `<body>` (the original hydration-mismatch bug report was a browser extension — Bitwarden — injecting `bis_register`/`__processed_...` attributes, not a real SSR bug). Wrapped children in `CartFlyProvider`.
- **`app/page.tsx`** — added `<AirlineLoop />` (right after Hero) and `<HowItWorks />` (last, before Footer) to the homepage section order.
- **`components/Header.tsx`** — full rework:
  - Removed the white banner background (`bg-white border-b`) entirely — logo, nav, and CTAs now float as independent pill/circle elements with `shadow-lg`, directly over whatever page content is behind the fixed header.
  - Logo is now a black circle (`w-11 h-11 rounded-full bg-black`) using `tak-mark-white.png` with `object-contain` (was the black-mark wordmark with `object-cover`, which would have cropped it in a circle).
  - Center nav uses `PillNav`; added a "Home" link (`{label: "Home", href: "/"}` at the front of `NAV_LINKS` and `SIDEBAR_ITEMS`).
  - Right-side order changed to **Cart → Chat Now → Order Now** (was Chat Now → Cart → Order Now), all pushed to the far right. Cart is a black circle icon button; Chat Now is a white pill with `WhatsAppIcon` + text (was icon-only before this session); Order Now stays the yellow pill.
  - Cart icon is wired to `useCartFly()`'s `cartIconRef` and plays a scale-bounce keyframe (`[1, 1.35, 0.9, 1]`) whenever `pulseKey` increments.
  - Mobile drawer (hamburger → `OptionWheel`) is unchanged in behavior, just restyled to match (circle button, no banner).
- **`components/Icon.tsx`** — added `WhatsAppIcon` (filled brand-mark SVG, since the rest of the icon set is stroke-based Feather-style and unsuited to the WhatsApp glyph).
- **`components/InfiniteMenu.css`** — `.face-title` (the big airline name shown when a sphere item is focused) now has `max-width: 11ch` and `line-height: 1.1` so long names like "BRITISH AIRWAYS" wrap onto multiple lines instead of overlapping the product image.
- **`components/Reveal.tsx`** — `RevealGroup` converted to `forwardRef` (merges the internal in-view-observer ref with a caller-supplied ref via a small `mergeRefs` helper) so `FeaturedCollection` could attach a scroll-tracking ref directly to it. `RevealItem` now spreads `...rest` props through (needed for `data-card` on featured items).
- **`components/catalog/CatalogClient.tsx`** — airline filter row of toggle buttons replaced with an `OptionWheel` (already-ported component, was only used in the header mobile drawer before) — single-select scroll-wheel picker, `"All Airlines"` as index 0. Page changed from `max-w-[1280px] mx-auto` to full viewport width (`w-full`), grid columns bumped to `xl:grid-cols-4 2xl:grid-cols-5` to use the space.
- **`components/corporate/CorporateLeadForm.tsx`** — rebuilt as a 3-step `Stepper` (name/company → email/phone → details) instead of one long form. **This was a best-guess interpretation** — the original request ("implement this component for contact us from...") arrived truncated and the user's one clarification attempt just re-pasted the same component spec rather than clarifying. The corporate lead form was the only concrete "contact us" form in the codebase, so that's what got converted. Flag to the user that this may not be what they meant. Submission logic: `handleSubmit` fires on `onFinalStepCompleted`; because `Stepper` collapses to just its checkmark row once complete (no way to reopen from outside), error/retry UI lives *outside* the `Stepper` (a "Try again" link that bumps a `key` to force a full remount back to step 1 — field values are preserved via lifted state in the parent, so nothing is lost, but the user does have to reclick through the steps).
- **`components/home/CustomizationPreview.tsx`** — step 1 "Choose aircraft" button label changed from `p.airline` to `p.name` (airline alone is no longer unique now that the catalog has multiple designs per airline — see catalog restructuring below). Wrapped the button list in `max-h-48 overflow-y-auto custom-scrollbar` since it's now ~29 buttons instead of ~9. Wired to `useCartFly()` via a `previewRef` on the preview image container.
- **`components/home/FeaturedCollection.tsx`** — now always a single horizontal scrollable row (was `flex sm:grid sm:grid-cols-3`, which wrapped to a multi-row grid at ≥640px once all 9+ products were shown instead of the original curated 3). Added `overscroll-x-contain` to kill trackpad rubber-band overscroll past the first/last card, and left/right gradient fade overlays (`opacity` driven by the existing `canScrollPrev`/`canScrollNext` state) that hide themselves at the true start/end.
- **`components/home/Hero.tsx`** — `STACK_SLUGS` updated to valid slugs after the catalog restructuring (e.g. `"emirates-a380"` → `"emirates-a380-crimson"`). GhostCursor (WebGL cursor-trail effect, added then removed this session — see below) is fully gone from this file.
- **`components/home/HighlightsBento.tsx`** — "From your message to your wall" rebuilt from a static `MagicBento` grid into a `position: sticky` pinned section (desktop only, `md:` and up) with 3 columns of lifestyle photos that scroll vertically (alternating up/down per column) as the user scrolls through a `300vh` pin range, using a doubled-image-list + `translateY 0%→-50%` technique for a seamless loop (no visible wrap seam). Mobile falls back to a plain horizontal `snap-x` scroll strip (no scroll-jacking on touch). `MagicBento.tsx`/`.css` are now unused but were **not deleted** (left in place in case they get reused elsewhere — flag if you want them removed).
- **`components/home/MarketplacePreview.tsx`** — label under each grid tile changed from `product.airline` to `product.name` (same uniqueness reasoning as CustomizationPreview), and the `"{PRODUCTS.length} aircraft"` copy changed to `"{PRODUCTS.length} designs across nine liveries"` since the count is no longer 1:1 with airlines.
- **`components/product/ProductDetailClient.tsx`** — wired to `useCartFly()` via a `galleryRef` on the main gallery image container; `handleAddToCart` now also calls `flyToCart(product.images[activeImage], galleryRef.current)`.
- **`data/products.ts`** — **major restructuring, see dedicated section below.**
- **`data/site.ts`** — added two `WA_MESSAGES` entries: `customPlaque(name, plaqueText)` and `deepCustomization(name)`, used by the new "Build your frame" wizard's WhatsApp handoffs.
- **`app/globals.css`** — added `.no-scrollbar` utility, `.airline-mark`/`.airline-mark__icon`/`.airline-mark__dot` styles (AirlineLoop), `html, body { overflow-x: hidden }` safety net.

---

## Data model change: product catalog restructured to per-design SKUs

**This is the biggest change this session and the one most likely to need follow-up.**

### What changed and why

The user asked: *"have each image that is not the same design and airline be a separate product sku and dont bulk segment based on the airline."* The old catalog had exactly 9 products (one per airline), with each product's `images[]` array actually containing **several visually distinct plaque designs** (different background color/art, occasionally a different frame color) mixed in with true duplicate/near-duplicate photos of the same design — the multi-image galleries were never "photos of one product," they were catalog-worth of unlisted variants.

I went through every image in `public/images/<airline>/` by hand (visual inspection, not automated) and classified each as either:
- a **distinct design** → its own new product/SKU with its own slug and page, or
- a **duplicate/near-duplicate** of another image in the same folder → folded into that SKU's `images[]` gallery, not a separate product.

Result: **9 products → 29 products.** Etihad and Saudia stayed as single products (their "gallery" images were genuinely duplicate photos of the same plaque, not different designs). Every other airline split into 3–5 designs.

### New `Product` shape (`data/products.ts`)

Added a `design: string` field (e.g. `"Crimson"`, `"White, Red Text"`, `"Standard"` for single-design airlines) alongside the existing fields. `name` is now `"{airline} {aircraft-code} — {design}"` for multi-design airlines (e.g. `"Emirates A380 — Crimson"`) or just `"{airline} {aircraft-code}"` for single-design ones (`"Etihad A380"`). `accent` was changed from "the airline's brand color" to "this specific design's dominant background color" (still a hex, still used for card/border treatment) — these are eyeballed approximations from the images, not sourced from a design system, so treat them as reasonable-but-not-pixel-verified.

### Full breakdown (slug → what it is)

- **Emirates A380** (5): `emirates-a380-crimson`, `-scarlet`, `-emerald`, `-white`, `-crimson-white-frame` (same crimson design, white frame instead of black — kept as its own SKU since frame color is a real physical difference)
- **Etihad A380** (1): `etihad-a380` — all 3 original images were the same design, kept as one product's gallery
- **Air Arabia A320** (3): `air-arabia-a320-heritage-red` (mosque/fort skyline motif), `-cream`, `-white`
- **flydubai 737 MAX** (3): `flydubai-737-max-navy`, `-white-red` (white bg, red lettering), `-white-blue` (white bg, blue lettering)
- **Saudia 787** (1): `saudia-787` — all 3 original images were the same green design at different angles, kept as one product
- **Concorde** (4): `concorde-red`, `-white-red`, `-white-navy`, `-navy` — all British Airways heritage livery per the images' own captions
- **Air India A350** (4): `air-india-a350-white`, `-purple`, `-red-special-edition`, `-gold`
- **British Airways A380** (4): `british-airways-a380-red`, `-white`, `-navy`, `-navy-special-edition`
- **Lufthansa A380** (4): `lufthansa-a380-gold`, `-navy`, `-white`, `-charcoal`

### Downstream fixes required by the restructuring (all done)

- `app/product/[slug]/page.tsx` needed **no changes** — `generateStaticParams()` already maps generically over `PRODUCTS`, so all 29 slugs got dedicated static pages automatically (verified via `npm run build`: 29 `/product/*` paths generated).
- `components/home/Hero.tsx` — `STACK_SLUGS` (6 hardcoded slugs for the hero card stack) updated to valid new slugs.
- `components/home/CustomizationPreview.tsx` + `MarketplacePreview.tsx` — labels switched from `product.airline` to `product.name` (airline name alone is no longer unique across products).
- `components/catalog/CatalogClient.tsx` — airline filter (`Array.from(new Set(PRODUCTS.map(p => p.airline)))`) still dedupes correctly to 9 airlines; no change needed there beyond the OptionWheel swap (separate request).
- `components/home/FeaturedCollection.tsx`, `components/home/CollectionSphere.tsx`, `components/cart/CartClient.tsx`, `components/product/ProductDetailClient.tsx` (related products) — all iterate `PRODUCTS` generically and needed no changes; they just now show more items, which is fine (Featured is a scroll row, CollectionSphere is a WebGL sphere, cross-sell is `.slice(0, n)`).

### Known gap / things to sanity-check in a fresh session

- **Cart data is slug-keyed** (`lib/cart-context.tsx`, `localStorage` key `tak-cart-v1`) with no migration for the old 9 slugs. This is fine for a pre-launch dev site with no real users, but if this ships and then gets restructured again later, add a migration or accept that old carts silently drop unknown slugs (`getProduct(slug)` returns `undefined`, `CartClient` should be checked for how it handles that — **not verified this session**).
- The `accent` hex per new design is an eyeballed approximation, not verified against actual brand/print specs.
- `docs/product_document.md` (referenced in `data/products.ts`'s header comment as the source of truth for "Current Catalog") was **not updated** to reflect the new 29-SKU structure — the comment at the top of `data/products.ts` still says "sourced from docs/product_document.md Section 5" but that doc likely still describes the old 9-product catalog. Worth reconciling if that doc is used elsewhere (e.g., by the founder for order fulfillment).

---

## Other decisions made without explicit confirmation (flag if wrong)

1. **AirlineLoop placement**: directly below the Hero, full-width white strip. Never explicitly confirmed by the user for the final logos-only version (was confirmed for the earlier text+icon version).
2. **AirlineLoop default color**: `var(--color-primary-deep)` (`#d9ae00`, darker yellow) rather than pure `var(--color-primary)` (`#f5c518`) — pure yellow text/icons on white read as low-contrast at small sizes; the deeper shade was used for legibility while staying "brand yellow."
3. **PillNav header colors**: `baseColor="#000000"`, `pillColor="#ffffff"` — these are literally the site's `--color-black`/`--color-white` tokens, but if "use our colors" meant something more yellow-forward than just the active-dot accent, that wasn't fully explored.
4. **GhostCursor**: added behind the Hero this session (per an explicit user request), then **fully removed** two messages later (per an explicit user request to remove it "from the header completely"). No trace should remain — confirmed via `grep` that nothing references `GhostCursor` or imports `three` anymore.

---

## Testing methodology used this session

No project-specific "run the app" skill exists yet (checked `.claude/skills/` — none found). Verification was done by:
1. `npx tsc --noEmit -p .` after every change (fast feedback).
2. `npm run build` (full production build + static generation) at major checkpoints.
3. Ad-hoc Playwright scripts (`npm install --no-save playwright`, chromium already cached at `~/Library/Caches/ms-playwright`) driving the **already-running dev server** at `localhost:3000` — screenshots read back via the `Read` tool to visually confirm each change. Scripts were written to a scratch file, run, then the file was overwritten for the next check (not preserved). `playwright` was uninstalled again at the end of the session each time to keep it out of `package-lock.json`.
4. The preloader (a ~3s intro video, `components/Preloader.tsx`) was bypassed in test scripts via `sessionStorage.setItem("tak-preloader-shown", "1")` + reload — needed to reach real content quickly.

If you want this to be less ad-hoc going forward, consider running `/run-skill-generator` (mentioned in the system prompt's skill list) to capture a proper project "run" skill.

---

## Build status at end of session

- `npx tsc --noEmit -p .` — clean, zero errors.
- `npm run build` — succeeds. 38 static routes total (29 of them `/product/[slug]`).
- `package.json` diff from session start: `+lenis`, `+react-icons`. Nothing else added/removed net (three and playwright were added and removed within the session).
- Dev server was running at `localhost:3000` throughout (started before this session, left running).

---

# Build Log — Session 2026-09-03 (deploy + Apple design tokens)

Two separate pieces of work in one session. Both are complete; the second is
**committed but deliberately NOT pushed**.

## 1. The site went live (done, deployed)

Before this session the storefront had never been deployed — no `.vercel`
link, no Vercel project, no GitHub deployments on `tohraan/website-tak`.

- **Live at https://aviators-keep.vercel.app** — Vercel project
  `aviators-keep`, org `tohraanahmadkhan-gmailcoms-projects`, git-connected to
  `tohraan/website-tak`, so **a push to `main` auto-deploys**.
- `NEXT_PUBLIC_SITE_URL=https://aviators-keep.vercel.app` is set for the
  production environment (needed for absolute WhatsApp/OG links).
- `RESEND_API_KEY` and `CORPORATE_LEAD_EMAIL` are **still unset in Vercel**, so
  `/corporate` form submissions will fail to send email. Everything else works.
- Gotcha worth knowing: the Vercel project *named* `the-aviators-keep`
  (`the-aviators-keep.vercel.app`) is **not this site** — it serves the
  SkyFrame CRM (`~/CRM-tak`, repo `tohraan/TheAviatorsKeep`, a Vite SPA). Its
  SPA rewrite returns 200 for every path including `/catalog`, so it *looks*
  live while being the CRM shell. Don't be fooled by the name.

## 2. Apple-derived design tokens (committed, NOT deployed)

Tokens were **measured off live Apple pages**, not guessed: a headless
Chromium loaded apple.com, apple.com/store and apple.com/shop/buy-mac/
macbook-pro and dumped computed styles plus frequency tables for radii,
easing, durations, colours and container widths. Full provenance table lives
in **`docs/design-tokens.md`** — read that before changing any token.

Guiding rule: **Apple's structure, TAK's colour.** Apple's blue (`#0071e3`)
was deliberately not adopted; the accent stays brand yellow `#f5c518`.

### What changed in `app/globals.css`

- **Neutral ramp** replaced Tailwind's blue-tinted greys with Apple's
  (`#fafafc`, `#f5f5f7`, `#e8e8ed`, `#d2d2d7`, `#6e6e73`, `#1d1d1f`, …). Because
  these override the Tailwind theme, every existing `text-gray-600` /
  `border-gray-200` in the app picked up the new temperature with no markup
  change. Also fixes a latent bug: `--color-gray-300` was referenced by
  `.airline-mark__dot` but never defined.
- **`--color-black` is now `#1d1d1f`**, not `#000000` — Apple never sets type
  in pure black. `--color-true-black` kept for anything that needs real black.
  This is the single biggest visual shift and it lands site-wide.
- **Type scale** rebuilt on Apple's measured size/line-height/tracking triples
  (80/84 −0.015em · 48/52 · 40/44 · 28/32 +0.007em · 24/28 · 21/25 +0.011em ·
  17/25 · 14/20 −0.016em · 12/16). Tailwind v4's `--text-*--line-height` /
  `--text-*--letter-spacing` sub-tokens carry the pairing, so `text-lg` etc.
  get Apple's tracking automatically. Note the **tracking sign flip** —
  negative under 17px, positive through 21–28px, negative again on display
  sizes. That flip is the most characteristic thing about Apple's text.
- **Font stack** is now SF Pro (via `-apple-system`) with the existing Inter as
  the fallback off Apple hardware. Optical split: `--font-display` for
  headlines, `--font-text` for body, matching Apple's Text/Display split.
- Root font-size deliberately **left at 16px** even though Apple's is 17px —
  Tailwind spacing is rem-based, so moving the root would inflate every margin
  and padding by ~6%. The 17px base sits on `body` instead.
- **Radii**: pill `980px` (Apple's literal button value), `18px` tile, `12px`
  card, `20px` media, `36/56px` oversized, `8px`, `5px`.
- **Motion**: `--ease-apple: cubic-bezier(0.4, 0, 0.6, 1)` (on 253+ elements of
  every page sampled — it is the house curve) with `0.32s` / `0.24s` /
  `0.16s` / `0.4s` durations.
- New component classes: `.btn` (+ `.btn-primary/-secondary/-muted/-on-dark/
  -sm`), `.chip`, `.tile`, `.field`, `.glass`.

### Component pass

Every CTA on the site was collapsed onto `.btn` — Hero, Header (both), Footer,
Cart (incl. checkout), PDP (add-to-cart, WhatsApp, sticky pair),
CustomizationPreview, MarketplacePreview, CorporateSection, CorporateCTA,
OurStoryClient. Filter chips in CatalogClient + CustomizationPreview became
`.chip`; the corporate lead form's inputs became `.field`; `ProductImage`
became `.tile` (the `#f5f5f7` plate + 18px radius that makes the catalog read
like Apple's store grid). Card surfaces on PDP/cart/catalog picked up 12–18px
radii. Hardcoded hexes passed as props were updated too: PillNav
`baseColor`/`pillTextColor` → `#1d1d1f`, OptionWheel → `#86868b`/`#1d1d1f`,
Hero `GradientText` → `["#86868b", "#f5c518", "#1d1d1f"]` (this also corrected
an off-brand `#eab308` yellow).

**Deliberate change of look, flagged in case it's unwanted:** Apple's buttons
are *regular weight, untracked, 17px*. TAK's were 14px semibold with
`tracking-wide`. `.btn` follows Apple. If the brand wants its louder buttons
back, that is one edit in `.btn`, not a component-by-component revert.

### Verified

- `npx tsc --noEmit -p .` clean; `npm run build` succeeds (38 routes).
- Screenshotted home / catalog / PDP / corporate / cart on the local dev
  server at **http://localhost:3101** (a dev server was already running on
  that port — `npm run dev` refuses to start a second one). Zero console
  errors on all five.
- Confirmed in the browser that the tokens actually resolve: body renders
  `SF Pro Text` 17px `rgb(29,29,31)`, buttons `980px` radius, transition
  `cubic-bezier(0.4, 0, 0.6, 1) 0.32s`.

### Status / next step

Committed on `main` locally. **Not pushed — pushing auto-deploys to
production**, and the user asked to review on localhost first. When approved:
`git push origin main` and the live site updates on its own.

### Known issue (pre-existing, not caused by this work)

On dark pages (`/corporate` hero) the header's logo mark is a dark circle on a
dark ground and nearly disappears. It was black-on-black before too; the token
change just makes it slightly less black. Needs a light variant of the mark
when the header sits over a dark section.

---

# Build Log — Session 2026-09-03, part 2 (Apple-style visual redesign)

Part 1 of this session put Apple's *tokens* on the site. This part is the
composition work: the sections themselves were re-laid-out so the site reads
like a product showcase instead of a well-spaced catalog. **Committed, not
pushed** (a push to `main` auto-deploys).

## The fact that unlocked everything

Every product photo in `public/images/**` is a **transparent-background
cut-out** (alpha 0 at all four corners — verified by reading pixel data, not
assumed). That means a frame can be treated as a real object sitting on the
page: no plate, no card, no border, and `filter: drop-shadow()` follows the
actual silhouette. Almost every layout decision below follows from that.

New CSS primitives in `globals.css`: `.object-shadow` / `-lg` / `-dark`,
`.ground-mist` / `.ground-ink` / `.ground-tint` (a radial wash driven by a
`--tint` custom property), `.scene`, `.eyebrow`, `.link-quiet`.

**`--tint` is fed from each product's own `accent` in `data/products.ts`**, so
scenes and product pages take on the livery's colour. That is the one piece of
this design that is TAK's and could not be lifted from Apple.

## Section-by-section

- **Hero** — was a 50/50 split with a 560px interactive card stack. Now one
  centred column of type over a single oversized frame anchored to the bottom
  edge and bleeding past the fold. The `Stack` card-stack and `GradientText`
  animated-gradient headline are **no longer used** (files still in
  `components/`); the headline is solid ink, which is what Apple does.
- **`FeaturedCollection` deleted** and replaced by **`Showcase.tsx`**: three
  full-bleed scenes that alternate composition — ink split with the object
  running off the right edge, a light centred scene with one giant object, and
  a tinted split running off the left. Each carries an eyebrow, one headline,
  one line of copy and a quiet chevron link. Images have a scroll-linked
  parallax (disabled under `prefers-reduced-motion`).
- **`MarketplacePreview`** — was 29 postage-stamp thumbnails in a 6-column
  grid. Now **one frame per livery (9)** at large scale with no plates, and a
  "View all 29 designs" link. *This is the one IA change in the pass*: the full
  29 live at `/catalog`, which is where they belong.
- **`CollectionSphere`** — was a WebGL sphere in a grey box inside a 1280px
  column; now full-bleed, full-height, type floating over it. Deliberately
  left on a **light** ground: `InfiniteMenu` clears its canvas to white and
  draws each item on a white disc, so an ink section behind it gets painted
  over anyway (`gl.clearColor(1,1,1,1)`, InfiniteMenu.jsx:740).
- **`CustomizationPreview`** — the configurator is now a scene: the frame is
  the biggest thing on screen, the ground crossfades to the selected livery's
  colour, and the 29 bordered chips became **colour swatches**. Opens on a
  real piece instead of an empty stage. All step logic is unchanged.
- **`CorporateSection`** — was a thin black strip with a headline and a
  button; now three frames overlapping in depth on ink.
- **`HowItWorks`** — kept the ScrollStack mechanic, dropped the card borders,
  doubled the product image size, promoted the type.
- **Catalog** — editorial masthead, filters as **type rather than pills**
  (active in ink, rest stepped back), and a 3-column grid of bare objects with
  a livery-tinted radial glow on hover. No tiles, no borders.
- **PDP** — was a 50/50 gallery + spec column. Now: a full-screen hero of the
  piece on its own livery-tinted ground, then one 680px column carrying blurb,
  personalization (hairline rows, not bordered boxes), CTAs and trust points,
  then a spec band, details, and a larger "More from the collection".
- **Our Story** — opening statement gets its own screen, "why TAK exists" is a
  split with the object running off the left, an **edge-to-edge four-up band of
  lifestyle photography**, and the pull-quote becomes a full-bleed ink scene.
- **Corporate** — hero is now a dark split with an oversized British Airways
  frame; the lead form came out of its white card onto an open light section.
- **Cart** — left as a utility page (a summary panel is a legitimate panel),
  just softened: pill steppers, rounded panels, more head room.

## Two things that needed fixing along the way

1. **The header had no answer to full-bleed scenes.** Two changes, both in
   `lib/useDarkHeader.ts`: the round controls (logo bubble, cart, menu) invert
   over any section marked `data-scheme="dark"` — the black mark used to
   disappear against the ink sections — and the header grows Apple's
   translucent plate once the page has scrolled at all, so headlines and
   imagery stop colliding with the nav. At the very top it stays perfectly
   clear.
2. **A real cascade bug from part 1.** `.btn` was declared *unlayered*, and
   unlayered rules outrank every layered utility, so `.btn { display:inline-flex }`
   silently beat `hidden` — the mobile header showed "Chat Now" and "Order Now"
   buttons that were supposed to be hidden below `sm`, pushing the menu button
   off-screen. All component classes are now inside `@layer components`, so
   utilities win again. Worth knowing if you add more component classes here.

## Verified

`tsc --noEmit` clean; `npm run build` succeeds (38 routes). Home, catalog,
PDP, corporate, our-story and cart screenshotted at 1440×900 and at 390×844
(2× DPR): zero console errors, zero page errors, no horizontal overflow on
mobile on any of the three main pages.

## Known limits

- `public/images/hero/emirates-a380-hero.png` is only 555×635, which caps how
  large the hero object can go before it softens on a retina display. A larger
  export of that render is the single highest-value asset upgrade available.
- The logo mark on `/corporate` no longer disappears (the header inverts), but
  there is still no light-ground variant of the mark itself.
