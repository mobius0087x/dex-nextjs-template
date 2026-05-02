# V8 Homepage — Prod Port Handoff

**Branch:** `feat/home-v8-sections`
**Created:** 2026-04-21
**Source prototype:** `/Users/witness/Desktop/Products/liberfi-growth-plan-20260416/04-homepage-revamp/03-design-system/`

This folder is a **read-only reference** — the V8 prototype as it stands. The actual production port happens in `src/sections/home/`.

---

## Scope on this branch

Replace the feature-intro sections of the live homepage with V8's:

| Live section (prod) | Replaces with (V8) | Status |
|---|---|---|
| `HomeHighlightFeatures` (`src/sections/home/home-highlight-features.tsx`) — carousel "8+ Trading Features" | **V8 Markets** — Spot / Perps / Prediction 3-row layout with Swap/Perps/Predict mocks | to port |
| *(new section, insert before/after Features)* | **V8 Agent-native** — "Built for agents." purpose block with dated-hedge commands + agent session log | to create |

Everything else on the live homepage stays untouched:
`HomeHero → HomeMinimal → [REPLACED] → [NEW AGENT] → HomeGrowth → HomeIntegrations → HomeDeploy → HomeLberfi → HomeCases → HomeFAQs → HomeAdvertisement`

Decide with product whether the Agent-native block goes **before** Markets (purpose → what) or **after** (what → why / purpose) before implementing.

---

## Where the V8 source lives (inside this folder)

### Markets section (Swap / Perps / Prediction)

| Artifact | File:Line | What it is |
|---|---|---|
| `V8Markets` | `homepage/V8.jsx:419` | Section wrapper: centered H2 `Spot. Perps. Prediction.` + 3 `V8ExecutionRow`s |
| `V8ExecutionRow` | `homepage/V8.jsx:395` | Reusable row: 2-col (text + mock), alternating `flip` prop for right-side text alignment |
| `SwapMock` | `homepage/V6.jsx:97` | Swap widget mock (SWAP/LIMIT/PERPS tabs, pay/get fields, swap CTA) |
| `PerpsMock` | `homepage/V6.jsx:120` | Perps price chart + LONG/SHORT + funding/OI/liq stats |
| `PredictMock` | `homepage/V6.jsx:152` | Binary market card (YES 62¢ / NO 38¢) + progress bar + vol/liq/ends |
| `DotStrip` | `homepage/V7.jsx:13` | `·` attribute strip primitive |
| `RealTxnBadge` | `homepage/V7.jsx:60` | `● REAL TXN` lime badge (only on Swap row) |

### Agent-native section (purpose)

| Artifact | File:Line | What it is |
|---|---|---|
| `V8Agent` | `homepage/V8.jsx:521` | Section wrapper: centered H2 `Built for agents.` + 2-col body (commands+attributes+CTA / session log) |
| `AgentSessionLog` | `homepage/V8.jsx:144` | Terminal-style log: typewriter first row + staggered fade for rest + blinking lime cursor |
| `useReducedMotion` | `homepage/V7.jsx:27` | Motion guard hook |
| `CountUp` | `homepage/V7.jsx:40` | Ease-out number tick-up (not used by Agent but by stats elsewhere) |

### Shared helpers

- `Shared.jsx` — `useInView`, `Reveal`, `Eyebrow`, `Btn`, `TENANTS`
- `colors_and_type.css` — CSS variable tokens (`--font-display`, `--font-mono`, `--ease-out-quint`, signal + verdict colors)
- `assets/` — logos + feature icons + webp backgrounds

---

## Port strategy: babel-standalone inline styles → Next.js 14 + MUI 5

The prototype runs in a single-page babel-standalone harness with **inline React styles** and CSS variables from `colors_and_type.css`. Porting to the prod stack:

1. **Tokens** — map CSS variables to the MUI theme (`src/theme/core/palette.ts`, `typography.ts`). Most already exist; the lime / verdict / grad-headline gradient may need alignment.
2. **Styles** — convert inline `style={{}}` to MUI `sx={{}}` prop, or to `Stack`/`Box`/`Typography` with theme-aware props. Keep `font-variant-numeric: tabular-nums` on all numerals.
3. **Fonts** — `Barlow` (display) + `Public Sans` (body) + `JetBrains Mono` (numerals) — confirm all three are registered in `src/theme/core/typography.ts`; Mono was flagged missing in the audit.
4. **Motion** — replace `useInView` with the existing `MotionViewport` helper in `src/components/animate`. Framer-motion is already in the stack. Reduced-motion guard via `useReducedMotion` from framer-motion.
5. **Mocks** — V6 mocks are self-contained JSX; port as dedicated components under `src/sections/home/components/mocks/`. Keep the gradient-filled SVG in Perps; it's what makes the chart feel alive.
6. **Client boundaries** — add `'use client'` at top of each new section file (prod already does this for `HomeDeploy` etc.).
7. **Agent session log** — the typewriter + staggered reveal uses `React.useEffect` + `setInterval`; straight port; respect reduced-motion (jump to final state, disable cursor blink).
8. **Copy deck** — all locked strings already in the prototype. Don't reinvent.

---

## Recommended port order

1. **Port V6 mocks** → `src/sections/home/components/mocks/{swap,perps,predict}-mock.tsx`
2. **Port V8 Markets** → `src/sections/home/home-markets.tsx` (new file replacing `home-highlight-features`)
3. **Port V8 Agent-native** → `src/sections/home/home-agent.tsx` (new file)
4. **Update `home-view.tsx`**: swap `HomeHighlightFeatures` → `HomeMarkets`, insert `HomeAgent` near it
5. **Delete or deprecate** `home-highlight-features.tsx` (move to `src/sections/home/_deprecated/` if anyone needs the carousel pattern later)

---

## Open questions for product

- `[CONFIRM]` — real npm package name (`@liberfi/sdk`?) and actual Skill install command. Prototype uses `[shipping Q2 · beta]` amber tag; prod may need different copy if unconfirmed.
- `[CONFIRM]` — beta signup URL (currently `liberfi.io/beta/agent` placeholder)
- Agent-native section placement (before Markets vs after)
- Whether to keep `RealTxnBadge` (V8 treats it as defense moment §4 — confirms "this swap is a live on-chain txn")

---

## Verification

- Run dev server locally (`yarn dev`), check:
  - Three rows render with V6 mocks
  - Perps row text right-aligns (flip=true)
  - Agent session log typewriter fires once (scroll into view)
  - Reduced-motion flag → no typewriter, no cursor blink
  - Lighthouse ≥ 90 (S0-1 constraint)

- Compare against `docs/homepage-v8-prototype/homepage/index.html` (open in browser, switch to V8 tab).

---

## Links

- Plan: `/Users/witness/.claude/plans/design-system-liberfi-v5v6-perps-predic-velvety-cherny.md`
- Growth plan: `/Users/witness/Desktop/Products/liberfi-growth-plan-20260416/`
- 0xkey reference: `/Users/witness/Desktop/Products/0xkey/apps/website/`
