# Homepage Redesign — Methodology

Handoff from the 0xkey homepage redesign (2026-03 → 2026-04). This doc is **the how**: the repeatable process, not the specific tokens or antipatterns (those are in the sibling docs). Read this first, then `DESIGN-SYSTEM-BOOTSTRAP.md`, then `ANTIPATTERNS-FROM-0XKEY.md`.

---

## 0. Starting posture

Before any pixel: the homepage exists to **prove the product is defensible**, not to describe its features. A marketing site that can be swapped 1:1 with a competitor's is a failed site — even if it's pretty. Every section must answer: *what can a viewer see here that they cannot see on our nearest competitor's site?*

On 0xkey that answer was: Möbius ribbon (two products / one trust root), pipeline with traveling request token (call → policy → proof), autonomous action log (agents as first-class), brutalist differentiator panels (vs Turnkey / AgentKit by name), blueprint enclave wireframe (hardware-real). None of these exist on Turnkey or OKX OnchainOS — that's the point.

Liberfi's equivalent question: *what does liberfi show on its homepage that Uniswap, Jupiter, 1inch, Raydium cannot*? Until you can name 3–5 defensible visuals, don't start composing sections.

---

## 1. Triangulation of references

Pick **three** reference sites, and for each write down explicitly what you **adopt** and what you **reject**. Two is too few (you'll clone one); four blurs the signal.

Template:

```
REF A: <site> — adopt: <one-line>. reject: <one-line>.
REF B: <site> — adopt: …
REF C: <era / movement, not a site> — adopt: …
```

0xkey example:

```
Turnkey       — adopt: near-black canvas, cream type, color restraint.
                reject: the timidity (no signature visuals, forgettable).
OKX OnchainOS — adopt: CLI-as-hero, access-mode badges.
                reject: glassmorphism, logo-crowd, marketing gloss.
2026 dev-infra trends — adopt: grotesque display + mono, single saturated
                signal color, comparison-as-content, brutalist density.
```

The explicit `reject` is more important than the `adopt`. It's how you avoid "pretty but indistinguishable from 20 other sites."

---

## 2. One signature moment per section

Every section gets **exactly one** distinguishable visual beat — a motion, a geometry, or an artifact that nothing else on the page repeats. Do not add a second. If a section doesn't earn one signature moment, it's probably two sections fighting, or it's filler.

0xkey's 11 sections and their moments (abbreviated):

| # | Section | Signature |
|---|---|---|
| Hero | — | deliberately empty (H1 + CTA + CLI only) |
| 01 | Two Products | Möbius ribbon (cyan↔violet flow, 24s spline) |
| 02 | Live | single-card carousel, 6s autoplay, glyph-per-actor |
| 03 | Flow | horizontal pipeline, cyan request token travels L→R |
| 04 | Primitives | 1px hairline grid, three-phase entry (iris → sweep → stagger) |
| 05 | Head to head | 3 stacked brutalist panels, huge italic indices |
| 06 | Integrate | live CliLine in header, 4 surface row cards |
| 07 | Agents | autonomous action log (terminal multi-row trace) |
| 08 | Trust | inline attestation block + 4 pillars + tabular audit grid |
| 09 | Scale | 4 big-number tabular stats + mono attribute strip |
| 10 | Ship | Aurora bookend (the only Aurora on the page) |

Note: **Hero chose emptiness as its moment.** That is a valid signature. More on that in `ANTIPATTERNS`.

---

## 3. Alternating section geometry

A homepage with 8–11 sections all center-aligned reads as a column of receipts. A homepage with 8–11 sections all left-aligned reads as a wall of documentation. Alternate deliberately.

0xkey convention: center-aligned sections are "product moments" (Two Products, Primitives, Agents, Scale, Ship). Left-aligned sections (with mono eyebrow `NN / LABEL`) are "developer density" (Live, Flow, Head to head, Integrate, Trust). The alternation is the rhythm.

Applied to liberfi: decide early which sections are "trader-facing product moments" vs "builder-facing density moments" and alternate them in the same way. Don't just pick based on content — pick based on **pace**.

---

## 4. Content discipline — less always wins

The single most repeated correction on 0xkey was "copy too heavy" / "首屏不要累赘" / "太多字". Every round, copy went down. Examples:

- **Hero**: started with decision feed + marquee + chain strip + H1 + subhead + 2 CTAs. Ended at H1 + 2 CTAs + one CLI command. (Decision feed moved to §02; marquee deleted; chain strip deleted.)
- **§05 Compare**: 12-row brutalist comparison matrix → 3 stacked claim panels.
- **§06 Integrate**: 4 surface cards each with their own code block → 1 CLI at top + 4 link-row cards.
- **§09 Scale**: 3-tab system (Secure / Flexible / Performant, ~12 sentences each) → 4 big-number stats + one mono attribute strip.

**Rule of thumb**: for every section, draft it, then ask "what's the most I can delete and still deliver the point?" The answer is almost always more than you think. A homepage is read in seconds, not minutes.

---

## 5. Reduced-motion as first-class

Not a last-step a11y checkbox. Every motion component is written with `useReducedMotion()` from framer-motion in its body, and the global `globals.css` has:

```css
@media (prefers-reduced-motion: reduce) {
  [class*="animate-"], .aurora-bg, .marquee-mask { animation: none !important; }
}
```

Both layers are needed — the global kills CSS animation; `useReducedMotion` short-circuits framer scroll triggers. If a motion component doesn't handle reduced-motion from the first commit, it won't be fixed later.

Also: all scroll-triggered animations use `useInView(ref, { once: true, margin: "-100px 0px" })`. No re-animation on re-scroll — that's a motion antipattern that makes a page feel janky on second pass.

---

## 6. Iteration cadence — 3 passes, not one

0xkey shipped the homepage in 3 named rounds (commits tell the story):

1. **`homepage visual redesign — signature moments + tokenized design system`** (d1231ce) — established tokens, mounted the 11-section skeleton with rough signature moments.
2. **`HeroV4, celestial dividers, §02 Live animation, unified terminal aesthetic`** (afd84bf) — polished the weak sections; unified the aesthetic language.
3. **(in progress) `design/homepage-polish-2026-04`** — imagery brief, orphan cleanup, accessibility pass.

Do not try to ship a final homepage in one pass. The pattern that works:

- **Pass 1 — frame**: tokens + all sections at rough fidelity. Ugly is fine; wrong structure is not.
- **Pass 2 — signature moments**: go section by section, promote the weak ones to signature-moment status, cut the ones that don't earn it.
- **Pass 3 — polish**: orphan cleanup, a11y, imagery, reduced-motion verification, 57-item review checklist (see `DESIGN-SYSTEM-BOOTSTRAP.md`).

Each pass should produce a shippable state. "Big-bang rewrite" is the enemy.

---

## 7. The handoff artifact

At the end of Pass 2, write a `DESIGN_NOTE.md` at the root of the site package. It captures:

1. Product context (one paragraph — what the product is, who it's for)
2. Visual north-star (the triangulation from §1)
3. Design tokens (color / type / spacing / radius)
4. Motion principles
5. Per-section design decisions (one subsection per section, ~100 words each, capturing shape + signature + any history of what was rejected and why)
6. Primitive inventory (table of `components/ui/*` with purpose)
7. Open design gaps (what's known-parked for the next round)
8. Stack & constraints

This doc is the single source of truth when you (or another agent / designer) returns in 2 months. 0xkey's version: `apps/website/DESIGN_NOTE.md`. Read it as a template.

**Imagery brief is a separate doc** (`IMAGERY_BRIEF.md`) — produced at the start of Pass 3, only after tokens and geometry are settled. Don't commission imagery while the composition is still in flux.

---

## 8. Anti-shape: the "11 centered columns" failure mode

If at any point the site scrolls as "header / copy block / 3 cards / header / copy block / 3 cards / ..." — stop and re-shape. The 0xkey early draft did this, and the rescue was §3 (alternating geometry) applied retroactively. It's much cheaper to plan the geometry alternation in Pass 1 than to re-shape in Pass 2.

Quick test: open the site, blur your vision (or zoom out to 25%). If every section looks like the same grayscale silhouette, the geometry failed. Each section should have a distinct silhouette even at 25% zoom.

---

## 9. What the user will repeatedly ask for

Based on 8 rounds of 0xkey feedback:

- **Less copy.** ("太多字", "copy太重", "首屏不要累赘")
- **More defensibility.** ("这个别人也能做", "千篇一律")
- **Fewer effects.** ("Aurora别到处都是", specifically on 0xkey)
- **More density where it matters** (tabular stats, mono labels, terminal lines)
- **Less density where it doesn't** (hero, bookend CTA)
- **Name the competitor.** Comparison-as-content reads as confidence.
- **Keep the signature visual; cut the explanation around it.** The Möbius needed no caption; the pipeline needed no legend.

Internalize these before the first draft and you'll skip 3 rounds of revision.

---

*Next: read `DESIGN-SYSTEM-BOOTSTRAP.md` for the token / primitive / motion plumbing, then `ANTIPATTERNS-FROM-0XKEY.md` for the specific failure modes to dodge.*
