# Liberfi Design System

> **LDS is not a UI skin. It is a configurable on-chain interaction language.**
>
> When a project team, KOL, or community needs to ship a DEX site in 30 minutes that looks professional, feels trustworthy, and exposes real on-chain data — LDS removes every decision unrelated to brand identity, and preserves every decision related to on-chain credibility.
>
> **Configurable:** color, radius, font family.
> **Not configurable:** state machines, feedback cadence, data authority.

---

## The company

**Liberfi** is a DEX-as-a-Service platform. A no-code creator studio that deploys a full trading platform — spot DEX, aggregation, perpetuals (via Hyperliquid), prediction markets, token launcher, buyback mechanics, multi-level referral, analytics — in ~10 minutes. Zero upfront cost, 0.1% platform fee on trades, user keeps 100% brand ownership. Launched on Solana; EVM / BSC roadmapped.

**The product being designed here** is the Liberfi marketing site + creator dashboard + generated-DEX template — three surfaces that share one token system.

## Sources (provided codebase, mounted read-only)

- `liberfi-dex-creator/` — Next.js 14 + MUI 5 + framer-motion + Privy auth + @solana-program. The marketing homepage and creator dashboard shell.
  - `src/theme/core/` — MUI palette + typography. **The authoritative token source.**
    - `colors.json` — full palette with 10-step grey scale
    - `typography.ts` — Public Sans (body) + Barlow (display)
  - `src/sections/home/` — the 11-section marketing page (hero, lberfi, highlight-features, deploy, pricing, faqs, testimonials, …)
  - `src/components/` — shared primitives (animate, carousel, chart, iconify, logo, …)
  - `src/layouts/` — main / dashboard / auth shells
  - `public/logo/` — logo-full.png, logo-single.svg
  - `public/assets/icons/home/` — 23 brand illustrative icons
- `liberfi-dex-creator/docs/homepage-redesign/` — three large design docs written for the in-progress homepage rebuild. They are the most important internal design reference we have:
  - `DESIGN-SYSTEM-BOOTSTRAP.md` — 3-layer token structure (neutrals / signal / verdict), banned fonts, motion curves, primitive inventory rules
  - `HOMEPAGE-METHODOLOGY.md` — triangulation, one signature moment per section, alternating geometry, 3-pass iteration
  - `ANTIPATTERNS-FROM-0XKEY.md` — 15 specific failure modes w/ fixes (cluttered hero, Aurora everywhere, 12-row comparison tables, signal-color inflation …)

These docs reference a sibling internal repo `/Users/witness/Desktop/Products/design-baseline/resources/` ("Mobius Design Engineering v1.0") that is **not provided**. We've internalized its rules from the docs.

---

## Index — what's in this folder

| File | Purpose |
|---|---|
| `README.md` | This file |
| `SKILL.md` | Agent-Skill manifest — invokable as the `liberfi-design` skill |
| `colors_and_type.css` | All CSS variables — tokens, semantic classes, fonts |
| `assets/logo-*.{png,svg}` | Liberfi logos |
| `assets/icons/ic-*.svg` | 23 illustrative icons (home-feature set) |
| `assets/*.webp` | Hero / feature / chart backgrounds |
| `preview/*.html` | Design-system cards (typography, color, spacing, components) |
| `ui_kits/marketing/` | Marketing site UI kit (hero, features, pricing, faqs) |
| `ui_kits/creator/` | Creator dashboard UI kit (deploy wizard, pool manager) |
| `ui_kits/dex/` | Generated-DEX template UI kit (swap, portfolio, markets) |

---

## Core philosophy (what to internalize before designing)

### Three layers

1. **Token (Foundation)** — immutable. Spacing grid, motion curves, verdict colors, type scale. Green always means filled, yellow always means system-pending, red always means on-chain error. **Theme-switch does not touch this layer.**
2. **Component (Storybook Core)** — Button, Input, Card, Table, Modal, Toast + business widgets (SwapBox, PositionCard, TaskCard, SmartMoneyRow, PredictionOutcomeBar). Each widget is an isolated module with a stable props contract.
3. **Theme (Brand Skin)** — configurable surface: primary color, logo, font family, hero copy. Default theme (and审美baseline) = **black canvas + fluorescent lime**.

### The two-color signal system

- **Black `#000000`** — long-session canvas. Low eye fatigue, matches Dune / GMGN / DEX Screener habits (zero migration cost).
- **Fluorescent lime `#CAFD5C`** — **state-highlight signal, not decorative brand color.** Appears only in: (1) key-interaction hover / active, (2) on-chain state-change flashes, (3) data-update glow.

**Hard constraint: fluorescent lime occupies ≤ 8% of any single viewport.** Over 8% and it stops being a signal and becomes noise.

### Terminal-grade responsiveness

Motion reference = Bloomberg terminal / IDE / CLI — not Dribbble.

- 120–200ms transitions. No 400ms "soft" ease-in-out.
- `ease-out` or `linear`. No `ease-in-out` jelly.
- Every on-chain action has **three explicit phases**: trigger → wait (with block-confirmation / ETA) → terminal (success or fail, clearly resolved). No vague loading spinners to paper over the middle state.

### Codeless-tenant hardening

Because third-party project teams skin LDS themselves, the system must tolerate bad configuration:

- Token layer auto-compensates contrast to maintain WCAG AA — do not rely on the tenant's taste.
- `empty` / `error` / `loading` states are system-provided, not tenant-customizable. This is where "Liberfi as infrastructure" earns its authority.
- Density has two fixed presets: **Compact** (pro / trading) and **Comfortable** (new user / marketing). Tenants pick; they do not design a third.

---

## Content fundamentals

### Voice

**Confident, terse, product-first.** The copy reads like an engineer's product page, not a marketing agency's. Read the real homepage taglines:

- `"Your DEX, Live in Minutes"` — hero H1.
- `"No Code · Full Ownership · Real-Time Analytics · Zero Upfront Cost"` — hero subhead as a **· bullet strip**, not a sentence.
- `"Launch, grow, and monetize your trading platform — all in one place."` — mission line.
- `"From idea to launch / 10 Minutes"` — paired label-number stat (this pair construction is canonical).
- `"Battle-tested contracts with seamless upgrade and synchronization support."` — feature copy: 1 claim, ≤ 12 words, no adjectives stacked.

### Casing & punctuation

- **Sentence case** for UI labels (`Configure Parameters`, not `Configure parameters`).
- **Title Case** for primary H1/H2 display headings (`Lightning Fast Deployment`, `Deploy Your Token Infrastructure`).
- **UPPERCASE** only for mono eyebrows / section numbering (`02 / LIVE`, `LIBERFI TOKEN ECONOMY`) — tracked at +0.14em, never loose-uppercase body.
- **em-dash `—`** is the primary in-sentence separator (`deploys automatically — generates token address and injects liquidity with time-lock.`).
- **`·` middle-dot** separates bullet-strip attributes (`· reproducible builds · AWS Nitro · passkey auth ·`).
- Dollar amounts: `$69`, `$129` — no decimals unless required. Percentages always with `%`: `0.1%`, `20%`.
- Always say **"10 minutes"** — it is Liberfi's signature number.

### Pronouns

**"You / your"** for the tenant (`Your Token, Your Economy`, `Your brand, your look.`).
**"We"** appears rarely, and only to anchor a claim of ownership: `"We handle smart contracts, liquidity, and deployment automatically."`
Never the third-person passive `"users will be able to…"`.

### Emoji & filler

- **Zero emoji** in production copy. Never.
- **No "✨ amazing"** / **no "🚀 launch"** / **no "💎 diamond-hands"** — if crypto-culture shorthand is needed, it appears as mono text (`gm`, `wgmi`) and stays in community channels, not product UI.
- **No Unicode decorative symbols** used structurally (the `·` bullet is the only exception, and is a typographic separator, not ornament).

### The anti-slop rules (from `ANTIPATTERNS-FROM-0XKEY.md`, internalized)

- **"太多字"** — if a section has more than 3 sentences, cut to 1.
- **Comparison matrices → 3 poster-scale claim panels.** Never 12 rows of ✓ / ✗.
- **Tabs hiding copy → replace with 3-4 tabular stats + a `·` attribute strip.** Tabs on a marketing page = "we couldn't decide."
- **No captions under signature visuals.** A visual that needs explaining has failed.
- **No "live" fake tickers on the hero.** Activity lives in its own §02-style section or gets cut.

### Concrete voice examples (copy-paste these to match tone)

- *FAQ answer:* `"10 minutes from signup to live."` — one line, period. No hedge.
- *Empty state:* `"No positions yet. Open your first trade to populate the feed."` — descriptive + next-action, no apology.
- *Error toast:* `"Swap reverted — slippage exceeded 0.5%. Retry with higher tolerance."` — reason first, fix second.
- *Pending toast:* `"Confirming on Solana · block 42 / ~15s remaining"` — progress made legible, not hidden behind spinner.

---

## Visual foundations

### Canvas

- **Pure black `#000000`** is the default page background. Not near-black, not navy — `#000`.
- **Cards** sit on the canvas with a subtle gradient `linear-gradient(180deg, #131411 0%, #0B0B0B 100%)` — just enough lift to separate without introducing a second color. Border `1px solid var(--divider)` @ ~20% grey-500 keeps the edge legible on black.
- **No gradients on the page background itself** — gradients live inside card lifts and on one accent word per h2.

### Imagery

- **Dark, high-contrast, technical.** The homepage hero is a looping `.mp4` (dark particulate field). Feature backgrounds are dark geometric webp renders (`bg1.webp`, `hero-blur.webp`) — not photoreal, not people, not stock.
- **No warm-toned photography. No illustrated characters. No 3D shapes with specular highlights.**
- If editorial imagery is needed in a future pass, it follows the 0xkey Pass-3 rule: blueprint / wireframe / dithered-grayscale, one concept per asset, strictly on palette.

### Type

| Role | Family | Why |
|---|---|---|
| Display (h1, h2, h3) | **Barlow** (800 / 700) | Geometric sans with narrow counters — reads technical, close to the `#ffffff → #CAFC60` gradient accent. |
| Body / UI | **Public Sans** (400 / 500 / 600) | Neutral open-source sans, bundled via `@fontsource`. |
| Mono / numerals / labels | **JetBrains Mono** (400 / 500) | For all numerals (tabular), eyebrow/overline, code, terminal lines, live badges. |

**Codebase shipped** Public Sans + Barlow. JetBrains Mono is added by this design system — the `DESIGN-SYSTEM-BOOTSTRAP.md` doc calls explicitly for a mono for "stats, latencies, prices, percentages, code hashes." Until then the code used body sans for numbers, which the docs flag as wrong.

**Banned** (from `banned-fonts.md` referenced in the doc stack): Inter, Arial, Roboto, Space Grotesk.

**One gradient allowed per section**: Barlow italic on a single accent word in the h2, using `var(--grad-headline)` (white → lime). Everywhere else type is a solid neutral or solid signal.

**Tabular numerals everywhere numbers appear.** The `.tabular` / `.mono` classes apply `font-feature-settings: "tnum"`.

### Color (see `colors_and_type.css` for the full variable set)

- **Signal primary** `#CAFD5C` — lime. Max 8% per viewport. Used for CTAs, lime-chip subtitle, hover underlines, data-update glow, the one-word accent.
- **Signal secondary** `#8E33FF` — violet, specialized cryptographic / special-state use only (not decorative).
- **Neutrals** a 10-step black→white scale, with `#0B0B0B`/`#131411` doing most card-lift work and `#919EAB` for secondary text.
- **Verdicts** green `#22C55E` (success / filled / up), yellow `#FFAB00` (pending / warning), red `#FF5630` (error / reverted / down), cyan `#00B8D9` (info). These are structural — the tenant **cannot** reconfigure them, because a red that isn't red breaks the on-chain contract.

### Borders

- **Standard divider** `rgba(145,158,171,0.20)` (grey-500 @ 20%) — hairline, 1px, everywhere cards meet.
- **Dashed divider** — `border-style: dashed` appears between pricing-plan columns and above CTA groups; it reads as "this separation is provisional / non-structural."
- **Lime-tinted border** `rgba(119,145,65,0.5)` — only on the lime-chip subtitle and lime-tinted stat card (hero's 4-up stat panel). Do not use this for generic cards.
- **One radius for cards:** `16px` (`--r-lg`). One radius for pills: `9999px`. Never three radii in one layout.

### Shadows & elevation

- Dark-first system. Outer shadows are `0 4px 16px rgba(0,0,0,0.35)` (card) and `0 12px 40px rgba(0,0,0,0.55)` (float).
- **Glow shadow `0 0 24px rgba(202,253,92,0.25)`** — the "lime signal glow" for hover/active/data-update. Used sparingly (again, 8% rule).
- **Hairline inset shadow** `inset 0 0 0 1px rgba(145,158,171,0.12)` on elevated cards — reads crisper than a `border` on dark surfaces because the 1px hits the inner edge, not the antialiasing transition.

### Transparency & blur

Sparingly. Two sanctioned uses:

- **Card overlay captions** on feature images — `background: linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.6) 100%); backdrop-filter: blur(10px)`. From `home-highlight-features.tsx`.
- **Glassmorphic stat panel** — `backdrop-filter: blur(35px)` + 1px lime-tinted border. Used once, for the hero-stats panel.

Do **not** blur nav bars, do **not** blur modal backdrops (use solid `rgba(0,0,0,0.85)` instead — blur on a full-screen modal is distracting).

### Layout rules

- **8pt grid throughout.** Spacing scale 4 / 8 / 12 / 16 / 24 / 32 / 40 / 48 / 64 / 80 / 112 / 160.
- **Section padding `y = 112px` (py-28)** uniform across every section. Never improvise section height.
- **Eyebrow → h2: 12px.** **Header block → body: 56px.** Canonical.
- **Cards inner padding 24px** default, **32px** for hero-density cards only.
- **Grid gap 24px** default.
- **Alternating geometry:** center-aligned sections = "product moments" (hero, two-products, scale, ship). Left-aligned with mono eyebrow `NN / LABEL` = "developer density" (flow, compare, integrate, trust). **Alternate** — don't ship 8 centered columns.

### Hover & press

- **Hover:** 120–160ms. Either (a) opacity to 0.8, or (b) lime underline slide, or (c) lime outer glow at 24px/25%. Pick ONE per component — not all three.
- **Press:** 80ms scale to 0.97 OR background shift 1 step darker. Not both.
- **Focus:** 2px outline `var(--signal-primary)` at 60% opacity. Always visible. Never `outline: none` without a replacement.

### Animation

- **Entry:** fade + translateY(24px) @ 200ms `ease-out-quint` cubic-bezier(0.22, 1, 0.36, 1). Scroll-triggered with `useInView({ once: true, margin: "-100px 0px" })`.
- **Ambient loops:** 24s per cycle, `ease-in-out` spline. Restricted to at most one section (e.g., the CTA bookend).
- **One motion beat per section.** Entry stagger OR hover glow, not both at the same time.
- **Reduced-motion guard** is first-class, not an afterthought. Every motion component checks `useReducedMotion()` and the global CSS media query kills `animate-*` / `aurora-bg` / `marquee-mask`.
- **Never `once: false`** — elements don't re-animate when you scroll past them twice.

### Iconography

See dedicated section below.

---

## Iconography

**Approach:** Single-line SVG iconography with a fluorescent-lime fill. All icons ship as **24×24 SVG** with `currentColor` on fills where possible, to swap for theme.

**What the codebase ships:** 23 hand-authored SVGs in `public/assets/icons/home/ic-*.svg`, all copied here to `assets/icons/`. They are **illustrative, not UI-chrome**:

| Icon | Use |
|---|---|
| `ic-blockchain` / `ic-defi` / `ic-yield` / `ic-yield2` | "Why Liberfi" 6-up feature grid |
| `ic-mining` / `ic-bridge` / `ic-security` | Same grid, lower row |
| `ic-swap` / `ic-exchange` / `ic-liquidity` | Feature-highlight carousel |
| `ic-token` / `ic-wallet` / `ic-staking` | Deploy-wizard step markers |
| `ic-network` / `ic-governance` / `ic-nft` | Roadmap section |
| `ic-signals` / `ic-dao` / `ic-smart-contract` | Trust / cross-sell |
| `ic-analytics` / `ic-make-brand` | Dashboard sidebar |

**UI chrome icons** (caret, close, check, copy, external-link, arrows) — the codebase uses **`@iconify/react`** with **`eva:*`** as the default pack (`eva:checkmark-fill`, `mingcute:close-line`, `material-symbols:*`). In this design system's prototypes we substitute **Lucide** via CDN because it renders identically and avoids an iconify-bundle dependency. **FLAG:** if pixel-parity with the real product is needed, swap Lucide for Iconify+Eva.

**Emoji:** **never** in UI. **Unicode:** the `·` middle-dot is the only sanctioned Unicode structural character (used for attribute strips).

**Logos:** `assets/logo-single.svg` is the mark-only (the lime "L"). `assets/logo-full.png` is the wordmark. Both kept in `assets/` at original resolution.

---

## Open questions / caveats

- The `design-baseline` internal repo referenced by the docs is not provided. Some guidance (the "57-item review checklist", `color-system-guide.md`) is inferred from summaries in the docs.
- The creator dashboard and generated-DEX template surfaces live in code but the **homepage redesign is mid-Pass-1**. UI kits here reflect the current code state, not the target end-state.
- **Mono font substituted** — JetBrains Mono via Google Fonts stands in for whatever the internal repo specifies. If the team has a licensed mono (Berkeley Mono? PP Neue Machina Mono?), swap here.
