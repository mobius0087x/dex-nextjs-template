# Homepage Refactor — Design Brief

**Audience mix:** KOLs, project founders, power traders, enterprise. Each variation should have at least one section that speaks to a different slice.

**Arcs explored (combined across variants):**
1. Problem → Solution
2. Product tour (4 pillars: **Deploy / Trade / Grow / Monetize**)
3. Live demo (interactive config-widget hero)

**Tone:** keep confident & terse; push harder on technical/infrastructure proof (audits, contracts, block times, tenant screenshots).

**Section anchor (5–7, medium length):**
```
01 Hero                 — narrative frame, CTA
02 Proof strip          — tenant logos / live metrics
03 Pillars or Demo      — the core value-loop
04 How it works         — the 10-minute journey, concrete
05 Why Liberfi          — differentiators (condensed from 6 → 4)
06 Pricing              — compact, no longer a full section
07 Close                — final CTA + docs/discord
```

---

## The four variations

### V1 · `quiet-monolith`  — low density, restrained lime, proof-first
- **Arc:** Problem → Solution
- **Hero:** massive Barlow statement set on plain black; one sentence of body; two CTAs. No gradient, no stat panel.
- **Lime usage:** only chips, numbers, one CTA. Everything else is grey-100/500.
- **Proof strip:** monochrome tenant logos in a single line. Hover → color.
- **Motion:** static. Type animates in once; nothing else.
- **Density target:** ~40% whitespace above the fold.
- **Who it's for:** founders and enterprise who distrust noisy crypto sites.

### V2 · `product-tour`  — medium density, four-pillar spine
- **Arc:** Product tour
- **Hero:** current headline pattern + 4-up stat panel, kept.
- **Spine:** one tall section per pillar, each a **sticky two-column** — title/desc pinned left, animated diagram/screenshot right.
  - Deploy → wizard steps animation
  - Trade → swap widget + orderbook snippet
  - Grow → referral tree diagram
  - Monetize → fee-flow diagram
- **Lime usage:** standard (~6% per viewport).
- **Who it's for:** project founders evaluating the full loop.

### V3 · `live-demo`  — high density, loud, interactive
- **Arc:** Live demo
- **Hero:** split. Left = H1 + body. Right = a **real, typeable config widget** — user types a symbol, sees a live preview card (token icon auto-generated from the symbol, supply formatted, fee computed). CTA under widget: "Deploy this token →".
- **Ticker:** thin lime ticker strip under header with live-feeling stats scrolling.
- **Proof:** real tenant screenshots in a 3-up mosaic.
- **Lime usage:** heavy — lime ticker, lime glow on widget, animated numerals.
- **Motion:** frequent, subtle — numerals tick, ticker scrolls, widget reacts.
- **Who it's for:** KOLs + power traders who want to feel the product.

### V4 · `infra-proof`  — technical, quiet-luxury, infrastructure-heavy
- **Arc:** Problem → Solution, told through architecture
- **Hero:** H1 + a **system diagram** behind (tenant → Liberfi core → on-chain contracts), not a blurred mesh.
- **Proof:** contract addresses, audit firms, block-time metrics, a reproducible-build badge.
- **Tenants:** shown as case-study rows with hard numbers (TVL, volume, days-live).
- **Lime usage:** minimal — only on numerics and "LIVE" tags.
- **Type:** slightly larger mono to push engineer vibe.
- **Who it's for:** enterprise partners + power users who want provable claims.

### V7 · `relight` — V5/V6 content, V1/V4 restraint (2026-04-20)
- **Arc:** Problem → Solution + Trisurface + DeFi execution surface
- **Why added:** V5/V6 correctly introduced perps + prediction + discover + portfolio (the Gate 2 moat), but drifted heavy — sticky pillars with manifests (V5) and five functional UI mocks (V6, incl. live-ticker) broke the engineer tone.
- **Hero:** Locked to the selected A-v preview: H1 `Your DEX, Live in Minutes.` (italic on `Live in Minutes`). Subhead `Launch a DEX from the web, a CLI, or an agent.` `·` attribute strip. Two CTAs: `Start Building Free` + `Launch App`. **Deploy pipeline 4-station ribbon** below — ambient 24s, reduced-motion freezes at `Live`.
- **Structure (7 sections):** Hero → Trisurface (Web / SDK / Skill) → Execution surface (Swap w/ `● REAL TXN` badge · Perps · Prediction — wireframe tiles, no charts) → Growth (Task engine · Discover · Portfolio — 3 flat blocks, no live table) → Proof + Live MAS counter → 10-minute deploy timeline + CLI → Close (`Start Building. Any surface.` + Template hover teaser).
- **Lime usage:** target ≤ 5% / viewport (stricter than system default).
- **Defense moments hit:** §2 Deploy pipeline · §3 Live MAS counter · §4 Task-engine REAL TXN · §1 Template hover — 4 of 5.
- **Explicitly banned in V7:** live tickers, gradient chart fills, multi-color product dots, functional UI mocks, section-background gradients (hero halo incl.).
- **Who it's for:** T4 founders (primary) + enterprise buyers (proof section) + power traders (execution surface).

---

### V8 · `substance` — Hero + 10 numbered, 0xkey-parity narrative (2026-04-21)
- **Arc:** full promise → proof → architecture → building blocks → defense → agent deep-dive → growth loop → deploy speed → chains → templates → ask → ship.
- **Why added:** V7 was logically clean but 5 copy-deck sections were unbuilt and agent-native had no spotlight. V8 closes that gap and elevates to 0xkey-level narrative density without copying.
- **Structure (Hero + 10):** Hero (with **Surface switcher 3-pill auto-rotate**) → 01 Markets (V7 execution content) → 02 Where We Win (**3 brutalist panels**, copy deck §04 locked claims) → 03 Three Surfaces (V7 Trisurface + inline mono command + beta tag) → **04 Agent-native** (biggest new section — dated commands `[shipping Q2 · beta]` + attributes + beta CTA + right-col agent session log with typewriter + staggered rows + blinking cursor) → 05 Task Engine (V7 Growth + **Define → Execute → Verify pipeline viz** prepended to cascade) → 06 Deploy (V7 timeline + **4 big stats** absorbing copy deck §07 Why Liberfi + **attestation badge**) → 07 Integrations (chain + partner mono strip) → 08 Templates (6-card hover gallery — §1 defense moment) → 09 FAQs (5 Q&A accordion) → 10 Close (V4 2-col + subhead `Free tier. No credit card. Live in 10 minutes.` + **Aurora ambient** — the only ambient loop on page).
- **Honest stance:** every aspirational SDK/Skill command carries `[shipping Q2 · beta]` amber tag. CTA `Join the agent-native beta →` acknowledges pre-ship state.
- **Motion inventory (1 beat/section):** Surface switcher rotate · row staggered reveal · brutalist panel slide · card iris · **typewriter + log stagger + cursor blink** · cascade stagger + CountUp + lime sweep · step stagger + stats CountUp · logo strip sweep · card hover edge+bg · accordion expand · Aurora radial ambient (Close only).
- **Defense moments hit:** §1 Template hover · §2 Deploy pipeline (integrated into Deploy) · §4 Task-engine REAL TXN · **Agent session log** · **3 brutalist Where-We-Win panels** — ≥ 5 moments.
- **Who it's for:** full audience — T4 founders (Markets + Templates), enterprise (Deploy + Integrations + FAQs), agent builders (Agent-native + SDK), power users (Where We Win + Task Engine).
- **Banned in V8 (in addition to V7 bans):** un-hedged aspirational claims (every `[shipping Q2]` tag enforced), feature-matrix tables, live-ticker tables, ambient gradients on >1 section.

---

## Switcher

Single `homepage/index.html` with a top bar letting the user flip between V1–V8 plus a side-by-side compare view. Each variant lives in its own `.jsx` so they're independently editable. Default on first visit: **V8**.

## Non-goals

- No new colors. Stay inside `colors_and_type.css`.
- No emoji. No AI-slop gradient backgrounds.
- No feature-matrix tables in any variant.
- Don't re-animate on scroll; `useInView({ once: true })`.
