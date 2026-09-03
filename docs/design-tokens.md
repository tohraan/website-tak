# Design tokens — Apple-derived

The token layer in `app/globals.css` is not a stylistic guess at "Apple-ish".
Every value marked *extracted* below was read off live Apple pages by loading
them in a headless Chromium and dumping `getComputedStyle` for sampled
elements plus a frequency count across the whole DOM.

**Sources sampled** (2026-09-03, 1440×900 desktop viewport):

- `https://www.apple.com/`
- `https://www.apple.com/store`
- `https://www.apple.com/shop/buy-mac/macbook-pro`

**What we adopted:** the neutral ramp, the type scale (size + line-height +
tracking as one inseparable unit), corner radii, easing, durations, container
widths, and the pill button geometry.

**What we deliberately did not adopt:** Apple's blue (`#0071e3` fill /
`#0066cc` link). TAK's accent stays brand yellow `#f5c518`. The rule is
*Apple's structure, TAK's colour*.

---

## Typography

Apple splits its typeface by optical size — `SF Pro Text` below ~21px,
`SF Pro Display` at 21px and above — and pairs every size with a specific
line-height **and** tracking.

| Role | Size / line-height | Tracking (extracted) | Token |
| --- | --- | --- | --- |
| Store h1 | 80 / 84 | −1.2px (−0.015em) | `--text-8xl`, `--text-display-2xl` |
| Page h1 | 48 / 52 | −0.144px | `--text-5xl`, `--text-display-lg` |
| Section headline | 40 / 44 | normal | `--text-4xl`, `--text-display-md` |
| Intro copy | 28 / 32 | +0.196px (+0.007em) | `--text-2xl` |
| Card headline | 24 / 28 | +0.216px (+0.009em) | `--text-xl` |
| Lead body | 21 / 25 | +0.231px (+0.011em) | `--text-lg` |
| Body (base) | 17 / 25 | 0 | `--text-base` |
| Caption | 14 / 20 | −0.224px (−0.016em) | `--text-sm` |
| Eyebrow / legal | 12 / 16 | −0.12px (−0.01em) | `--text-xs`, `--text-eyebrow` |

The characteristic detail is the **sign flip**: tracking is negative below
17px, slightly *positive* through the 21–28px intro range, and negative again
on display sizes. Encoding it on the tokens means every `text-lg` / `text-2xl`
in the app gets it for free.

Body colour is `#1d1d1f`, never pure black. Body is antialiased on every
Apple page (`-webkit-font-smoothing: antialiased`).

Note: Apple sets its root font-size to **17px**. We leave the root at the
browser default and put 17px on `body` instead — Tailwind's spacing scale is
rem-based, so moving the root would silently inflate every margin and padding
on the site by ~6%.

## Colour — neutrals

| Token | Value | Provenance |
| --- | --- | --- |
| `--color-gray-50` | `#fafafc` | extracted (page ground) |
| `--color-gray-100` | `#f5f5f7` | extracted (Apple's signature ground / tile fill) |
| `--color-gray-200` | `#e8e8ed` | extracted (`rgba(232,232,237,.4)` fill) |
| `--color-gray-300` | `#d2d2d7` | extracted (hairline, `rgba(210,210,215,.64)`) |
| `--color-gray-400` | `#aeaeb2` | system ramp (not sampled directly) |
| `--color-gray-500` | `#86868b` | system ramp — Apple's muted label |
| `--color-gray-600` | `#6e6e73` | extracted (secondary text) |
| `--color-gray-700` | `#515154` | system ramp |
| `--color-gray-800` | `#424245` | system ramp |
| `--color-gray-900` | `#1d1d1f` | extracted (primary ink) |
| `--color-black` | `#1d1d1f` | remapped — Apple never sets type in `#000` |
| `--color-true-black` | `#000000` | kept for surfaces that genuinely need it |

These override Tailwind's default (blue-tinted) greys, so existing markup like
`text-gray-600` and `border-gray-200` picks up Apple's neutral temperature
with no per-component change. Same for `--color-black`: remapping it once
shifted the site's ink from `#000` to `#1d1d1f` everywhere.

## Shape

Frequency of `border-radius` across the sampled pages:

| Radius | Where | Token |
| --- | --- | --- |
| `980px` | buttons — 33 occurrences on apple.com | `--radius-pill` |
| `18px` | store product tiles — 74 occurrences | `--radius-lg` |
| `12px` | configurator cards — 28 occurrences | `--radius-md` |
| `20px` | media tiles | `--radius-xl` |
| `36px` / `56px` | oversized marketing tiles | `--radius-3xl` / `--radius-4xl` |
| `8px` | compact controls | `--radius-sm` |
| `5px` | chips | `--radius-xs` |

`980px` is Apple's own literal value for a pill — a number large enough that
the radius always fully rounds regardless of height.

Button geometry, extracted: `padding: 11px 21px` at `17px/400` (large),
`padding: 8px 15px` at `14px/400` (small). Apple's buttons are **regular
weight and untracked** — emphasis comes from fill and size, never from bold
uppercase letterspacing. `.btn` / `.btn-sm` in `globals.css` implement this.

## Motion

| Token | Value | Provenance |
| --- | --- | --- |
| `--ease-apple` | `cubic-bezier(0.4, 0, 0.6, 1)` | extracted — 253+ elements per page; the house curve |
| `--ease-apple-out` | `cubic-bezier(0, 0, 0.5, 1)` | extracted (store) |
| `--ease-apple-soft` | `cubic-bezier(0.25, 0.1, 0.3, 1)` | extracted |
| `--duration-slow` | `0.32s` | extracted — dominant duration (262 elements) |
| `--duration-base` | `0.24s` | extracted — second most common (140) |
| `--duration-fast` | `0.16s` | extracted |
| `--duration-slower` | `0.4s` | extracted |

Apple's curve is symmetric and unhurried: no bounce, no overshoot.

## Layout

| Token | Value | Provenance |
| --- | --- | --- |
| `--container-reading` | `640px` | extracted (text measure) |
| `--container-content` | `980px` | extracted (classic Apple content column) |
| `--container-body` | `1024px` | extracted — most common `max-width` (14–15 per page) |
| `--container-wide` | `1280px` | TAK's existing outer bound, kept |

These are available as `max-w-content` etc. The catalog grid intentionally
still runs wider than 1024px — Apple's own store shelves are full-bleed.

## Glass

Apple's global nav is a translucent plate: `rgba(255,255,255,0.8)` with
`backdrop-filter: saturate(180%) blur(20px)` — available as `.glass`.

---

## Reproducing the extraction

The extraction was a throwaway Playwright script (headless Chromium, desktop
UA) that, per page, dumped: computed type styles for `h1`–`h3`/`p`/buttons,
and frequency tables for `border-radius`, `transition-timing-function`,
`transition-duration`, `background-color`, `font-family` and `max-width`
across the first 4000 elements. Re-run it against the same three URLs if
Apple refreshes its system and these values need re-checking.
