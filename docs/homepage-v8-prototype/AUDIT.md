# V8 Homepage — Prod Compatibility & Asset Audit

**Branch:** `feat/home-v8-sections`
**Audit date:** 2026-04-21
**Target:** replace live liberfi.io homepage with the V8 prototype layout end-to-end.

---

## Summary

Compat is **good overall**. The MUI theme already uses the V8 lime (`#CAFD5C`) as `primary.main`. The only material blocker was a missing mono font; that's now declared. Video assets used by V8 Hero and Close already ship in the repo. Integration logos are newly migrated. Primitive helpers (DotStrip, CopyButton, CountUp, useInView, useReducedMotion, RealTxnBadge) are scaffolded under `src/sections/home/_v8/`.

The remaining work is the actual **section ports** — V8's 10 sections rewritten as MUI components, plus 3 complex mocks (Swap / Perps / Predict). That's where the bulk of the engineering sits.

---

## 1. Compatibility — what's in place

| Area | Status | Note |
|---|---|---|
| **MUI theme lime** | ✅ | `primary.main: #CAFD5C` in `src/theme/core/colors.json` — no new palette needed |
| **Barlow display font** | ✅ | `@fontsource/barlow` already imported in `src/global.css`, `secondaryFont` export in `typography.ts` |
| **Public Sans body** | ✅ | Already registered as `primaryFont` (default) |
| **JetBrains Mono** | 🟡 **declared**, needs `yarn install` | Added to `package.json:31` + imports in `global.css:16-19` + `monoFont` export in `typography.ts` |
| **Dark palette** | ✅ | `dark.background.default: #000000` in `palette.ts:92` |
| **framer-motion** | ✅ | Dep present. V8 primitives use plain IntersectionObserver for now; optional future migration to `framer-motion useInView` |
| **'use client'** | ⚠️ required | Every V8 section file must start with `'use client'` (all our components use React hooks) |
| **Next.js basePath** | ⚠️ | V8 prototype references `../assets/…`. Prod references `${CONFIG.site.basePath}/assets/…`. All ports must use `CONFIG.site.basePath` prefix |
| **Hero video `top.mp4`** | ✅ | Already at `public/assets/video/top.mp4`, used by current `HomeHero` |
| **Close video `ready.mp4`** | ✅ | Already at `public/assets/video/ready.mp4`, used by `HomeAdvertisement` |
| **Integration logos** (8 svgs) | ✅ **migrated** | Now at `public/assets/integrations/{chain-sol,chain-eth,chain-bnb,partner-hl,partner-jup,partner-kalshi,partner-poly,partner-uma}.svg` |
| **Liberfi logo** | ✅ | `public/logo/logo-single.svg` exists, used by V8 via `<img>` |
| **Home icons** | ✅ | `public/assets/icons/home/ic-*.svg` — 23 icons ready |

---

## 2. Files changed in this phase

| File | Change | Line ref |
|---|---|---|
| `package.json` | Added `@fontsource/jetbrains-mono@^5.0.18` to deps | line 31 |
| `src/global.css` | Added 4 `@import '@fontsource/jetbrains-mono/{400,500,600,700}.css'` | after Barlow block, line 16-19 |
| `src/theme/core/typography.ts` | Exported `monoFont = setFont('JetBrains Mono')` | after line 27 |
| `src/sections/home/_v8/primitives.tsx` | New — DotStrip / CopyButton / CountUp / useInView / useReducedMotion / RealTxnBadge | fresh file |
| `public/assets/integrations/*.svg` | 8 new SVGs (3 chains + 5 partners) | — |

---

## 3. Asset issues — open items

### 3.1 Partner logo placeholders (trademark consideration)

`partner-hl.svg` (Hyperliquid), `partner-poly.svg` (Polymarket), `partner-kalshi.svg` (Kalshi) are **hand-crafted monogram placeholders**, not the real brand marks. They use brand-representative colors + first-letter monograms for visual consistency in the prototype.

**Before production release**: request authorized brand assets from:
- Hyperliquid — `brand.hyperliquid.xyz` or brand team DM
- Polymarket — `polymarket.com/brand` or press contact
- Kalshi — media kit on kalshi.com

Drop-in replacement: overwrite the three files at the same paths; no code changes needed.

### 3.2 Chain logos (iconify, cryptocurrency-color)

`chain-sol.svg`, `chain-eth.svg`, `chain-bnb.svg` are from iconify's `cryptocurrency-color` collection (MIT-licensed icons widely used in Web3 projects). No trademark issue.

### 3.3 UMA and Jupiter (iconify, token-branded)

`partner-uma.svg` and `partner-jup.svg` from iconify's `token-branded` collection. Same license posture.

---

## 4. Section port work — estimated scope

10 sections to port from `docs/homepage-v8-prototype/homepage/V8.jsx` (Hero + 01–09) plus V7's `GrowCascadeViz` and V6's three mocks.

| Section | Source file:line | Target file | Difficulty | Notes |
|---|---|---|---|---|
| Hero | `V8.jsx:369` `V8Hero` + `V8.jsx:341` `V8HeroBackground` | `src/sections/home/home-hero.tsx` (rewrite) | ⭐⭐ Medium | Reuse existing `top.mp4` ref. Add `SurfaceSwitcher` primitive |
| Markets | `V8.jsx:490` `V8Markets` + `V8.jsx:466` `V8ExecutionRow` | `src/sections/home/home-markets.tsx` (new) | ⭐⭐⭐ Hard | Uses 3 mocks (Swap/Perps/Predict); most visual-heavy section |
| Where We Win | `V8.jsx:509` `V8WhereWeWin` + `V8.jsx:111` `BrutalistPanel` | `src/sections/home/home-where-we-win.tsx` (new) | ⭐⭐ Medium | 3 brutalist panels with gradient numbers |
| Three Surfaces | `V8.jsx:493` `V8ThreeSurfaces` + `V8.jsx:455` `TrisurfaceCardV8` | `src/sections/home/home-three-surfaces.tsx` (new) | ⭐⭐ Medium | Mouse-follow glow via CSS vars; reuse `CopyButton` |
| Agent-native | `V8.jsx:521` `V8Agent` + `V8.jsx:144` `AgentSessionLog` | `src/sections/home/home-agent.tsx` (new) | ⭐⭐⭐ Hard | Typewriter + staggered log + blinking cursor |
| Task Engine | `V8.jsx:566` `V8TaskEngine` + `V8.jsx:302` `TaskPipelineViz` + `V7.jsx:77` `GrowCascadeViz` | `src/sections/home/home-task-engine.tsx` (replaces `home-growth.tsx`) | ⭐⭐⭐ Hard | Cascade viz: staggered reveal + CountUp + lime sweep |
| Deploy | `V8.jsx:700` `V8Deploy` + `V8.jsx:645` `V8DeployStep` | `src/sections/home/home-deploy.tsx` (rewrite) | ⭐⭐ Medium | Vertical backbone line + per-step CLI |
| Integrations | `V8.jsx:655` `V8Integrations` + `V8.jsx:256` `IntegrationStrip` | `src/sections/home/home-integrations.tsx` (rewrite) | ⭐ Easy | Plug in `public/assets/integrations/*.svg` |
| Templates | `V8.jsx:673` `V8Templates` + `V8.jsx:338` `TemplateCard` | `src/sections/home/home-templates.tsx` (new) | ⭐ Easy | 6 hover-accent cards |
| FAQs | `V8.jsx:703` `V8FAQs` + `V8.jsx:378` `FAQItem` | `src/sections/home/home-faqs.tsx` (rewrite) | ⭐ Easy | Simple accordion |
| Close | `V8.jsx:732` `V8Close` + `V8.jsx:341` `V8CloseBackground` | `src/sections/home/home-advertisement.tsx` (rewrite) | ⭐ Easy | `ready.mp4` already wired |

Plus three mocks:
| Mock | Source | Target | Difficulty |
|---|---|---|---|
| `SwapMock` | `V6.jsx:97` | `src/sections/home/_v8/mocks/swap-mock.tsx` | ⭐⭐ Medium (tabs + tokens) |
| `PerpsMock` | `V6.jsx:120` | `src/sections/home/_v8/mocks/perps-mock.tsx` | ⭐⭐⭐ Hard (SVG chart with gradient) |
| `PredictMock` | `V6.jsx:152` | `src/sections/home/_v8/mocks/predict-mock.tsx` | ⭐⭐ Medium (YES/NO + progress bar) |

**Total estimated effort**: 14 files, ~1200–1500 lines of JSX + styles. At steady pace, 2–3 focused work sessions.

---

## 5. Migration recipe (apply per section)

1. Copy JSX from prototype, add `'use client'` at top.
2. Replace `React.useXxx` with direct imports: `import { useState, useEffect, useRef } from 'react'`.
3. Replace CSS var references:
   - `var(--font-display)` → `secondaryFont` (from `theme/core/typography`)
   - `var(--font-mono)` → `monoFont`
   - `var(--font-sans)` → `primaryFont` (or just rely on body default)
   - `var(--fg-secondary)` → `var(--palette-text-secondary)` or `(theme) => theme.palette.text.secondary`
   - `var(--ease-out-quint)` → `cubic-bezier(.22, 1, .36, 1)` (inline literal)
4. Replace asset paths: `../assets/xxx` → `${CONFIG.site.basePath}/assets/xxx`.
5. Wrap the section in `<Stack component="section" sx={{ py: 14 }}>` for the 112px section padding rhythm.
6. For hand-rolled `useInView`, use the `useInView` export from `_v8/primitives.tsx`.
7. For `<Btn primary/ghost>` prototype component, use MUI `<Button variant="contained"/ "outlined">` with `sx` overrides — or port Btn as a primitive if the style is worth reusing.

---

## 6. home-view.tsx re-composition

Current prod order:
```
HomeHero → HomeMinimal → HomeHighlightFeatures → HomeGrowth →
HomeIntegrations → HomeDeploy → HomeLberfi → HomeCases →
HomeFAQs → HomeAdvertisement
```

Target V8 order:
```
HomeHero → HomeThreeSurfaces → HomeMarkets → HomeWhereWeWin →
HomeAgent → HomeTaskEngine → HomeDeploy → HomeIntegrations →
HomeTemplates → HomeFAQs → HomeAdvertisement (= V8Close)
```

Sections to **remove** from current view:
- `HomeMinimal` — absorbed into V8 Hero + ThreeSurfaces
- `HomeHighlightFeatures` — replaced by V8 Markets
- `HomeLberfi` — not represented in V8 (drop)
- `HomeCases` — not represented in V8 (drop; tenant content deferred until Batch 1 real data)

Sections to **rename**:
- `HomeGrowth` → `HomeTaskEngine` (per V8 framing)

---

## 7. Next-turn work plan (recommended order)

1. Run `yarn install` to pick up `@fontsource/jetbrains-mono`.
2. Port `SurfaceSwitcher` primitive (needed by Hero).
3. Port `HomeHero` using `top.mp4` + `SurfaceSwitcher`.
4. Port V6 mocks (Swap / Perps / Predict) as `_v8/mocks/*.tsx`.
5. Port `HomeMarkets` consuming the mocks.
6. Port `HomeWhereWeWin`, `HomeThreeSurfaces`, `HomeAgent` (largest lift).
7. Port remaining sections.
8. Update `home-view.tsx` composition.
9. Run `yarn dev`, eyeball, iterate.
10. Run `yarn ts` and `yarn lint` — fix issues.
11. `yarn build` Lighthouse pass (S0-1 gate: ≥ 90).

---

## 8. Open product decisions blocking final publish

- Real `@liberfi/sdk` npm package + `liberfi-skill` CLI — still `[shipping Q2 · beta]` placeholder.
- Agent-native beta signup URL.
- Batch 1 tenant logos — Where We Win and Templates still render without real tenant proof.
- Licensed Hyperliquid / Polymarket / Kalshi logos — currently monograms.

None of these block the MUI port itself; they're fill-in content.
