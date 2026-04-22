# Design System Bootstrap

The plumbing you install in Pass 1 before any section-level composition. All decisions below are the ones that held up through 3 passes of 0xkey iteration — deviate only when you have a documented reason.

---

## 0. Single source of truth

`/Users/witness/Desktop/Products/design-baseline/resources/` is the company-wide design OS. Always cite it. Files:

- `SKILL.md` — Mobius Design Engineering v1.0, the 10+2 priority rules and 6-stage workflow
- `color-system-guide.md` — the 3-layer token structure below
- `typography-guide.md` — font pairings + the banned list
- `banned-fonts.md` — explicit blacklist
- `design-brief.md` — tone & voice reference
- `review-checklist.md` — 57-item pre-ship audit (run once per pass, mandatory before public ship)

**Any design choice that can't cite one of these docs needs a written reason.** "I felt like it" is not a reason. Personal taste calls that make it into code are the single largest source of drift.

---

## 1. Color — 3 layers, token-only

```
LAYER 1 — neutrals (canvas → type scale)
--neutral-0: 0 0% 4%      canvas (page background)
--neutral-1: 0 0% 7%      card background
--neutral-2..6             intermediate scale (borders, muted text)
--neutral-7: 0 0% 70%     secondary text
--neutral-8: 40 15% 94%   primary text ("bone", off-white)

LAYER 2 — signal (brand accent, max 2)
--signal-<primary>:   <h s l>   live / CTA / primary signal
--signal-<secondary>: <h s l>   one specialized meaning only
                                 (0xkey: cryptographic artifacts)

LAYER 3 — semantic verdicts
--verdict-allow:   142 71% 45%
--verdict-deny:    0 72% 51%
--verdict-require: 38 92% 50%
```

### Rules

1. **All color in components comes from CSS variables.** No hardcoded `#abc123` in JSX/TSX. No `text-blue-500` Tailwind literals for brand color — create tokens.
2. **Max 2 signal colors.** 0xkey started with 3 (cyan, violet, brand-blue) and cut to 2 in Pass 2. The third color always erodes the meaning of the first two. Pick the primary (CTA, live, signal) and optionally one specialized second (artifacts, special state). That's it.
3. **Every new color proposal must answer: what existing token does this replace or extend?** If the answer is neither, reject it.
4. **Legacy aliases allowed for one cycle.** 0xkey kept `--brand-blue` as a legacy alias for one round, scheduled for deletion. Don't keep them forever; they become zombie colors.

### HSL not hex

Tokens are stored as HSL triplets (`0 0% 4%`) so Tailwind's `hsl(var(--neutral-0) / 0.5)` syntax works for opacity variants without needing a second token.

---

## 2. Typography

### Banned (from `design-baseline/banned-fonts.md`)

Inter, Arial, Roboto, Space Grotesk. If you see any of these in a proposal, reject.

### Stack on 0xkey (use as default — customize only with reason)

| Role | Font | Where |
|---|---|---|
| Sans / body | `DM Sans` via `next/font/google` | body text, UI |
| Mono | `JetBrains Mono` | labels, code-hashes, live badges, eyebrow tracking, all numerals in stats |
| Display / italic accent | `Instrument Serif` italic | **exactly ONE** gradient italic highlight per h2 section header |

### Rules

1. **Gradient type is forbidden except in the one Instrument Serif italic word per h2.** This is the only gradient allowed anywhere on the site. Everywhere else: solid color. Gradients-on-type is how sites look like 2019 SaaS pages.
2. **Tabular numerals everywhere numbers appear.** Apply a `.tabular` utility (`font-feature-settings: "tnum"`) to all stats, latencies, prices, percentages, codeHashes. Non-tabular numerals in a stat grid feel sloppy.
3. **Scale**: modular, 16px base × 1.25. Don't improvise sizes — quantize to the scale.
4. **Mono is structural, not decorative.** Use it for labels, eyebrows (`02 / LIVE`), terminal lines, audit table headers. Don't use it for body copy — that's the "crypto-tryhard" look.

---

## 3. Spacing — 8pt grid

| Layer | Value | Where |
|---|---|---|
| Section padding (y) | `py-28` | every section uniformly |
| Eyebrow → h2 | `mb-3` | all section headers |
| Header block → body | `mb-14` | all section bodies |
| Card inner padding | `p-6` | canonical |
| Card inner (hero-like) | `p-8` | only for hero-density cards |
| Grid gap | `gap-6` | default |

**Uniform section padding matters a lot.** 0xkey's early drafts had 5 different section paddings — it read as "someone forgot to decide." Lock `py-28` (or your chosen value) and never deviate.

---

## 4. Radius

One value for cards: `--radius-card: 1rem` → `rounded-2xl`.
One value for pills: `rounded-full`.
That's it. No `rounded-lg` on some cards and `rounded-xl` on others.

---

## 5. Motion

### Ease curves (two, both memorized)

```
UI transitions / entrances:  [0.22, 1, 0.36, 1]  ease-out-quint
Ambient SMIL loops:          keySplines="0.37 0 0.63 1"
```

### Rules

1. **`useInView(ref, { once: true, margin: "-100px 0px" })`** — the standard scroll-trigger. Never `once: false` (re-animation on re-scroll feels broken).
2. **Every motion component handles reduced-motion.** Use framer-motion's `useReducedMotion()` in the component body and short-circuit animations when true. Also keep the global CSS guard (see `HOMEPAGE-METHODOLOGY.md` §5).
3. **One motion language per section.** If the section has a scroll-in stagger, don't also have a hover-wobble and a cursor-tracking glow. Pick the beat.
4. **Ambient loops are slow.** 18–24 seconds per cycle, ease-in-out spline. Anything under 10 seconds feels nervous; anything over 30 feels dead. 0xkey's Möbius is 24s — that's a good reference.

---

## 6. Primitive inventory discipline

The `components/ui/` directory is the primitive library. Rules for what lives there:

1. **Promote to primitive only when reused 2+ times.** A one-off visual can stay inline in its section. Don't pre-optimize.
2. **Delete orphan primitives each pass.** 0xkey currently has 4 orphans (`AttestationBadge`, `Marquee`, `ShowcaseSection`'s `ArrowGlyph`, `ProductModules`) — they're tracked explicitly in `DESIGN_NOTE.md` §7. Budget a "clean up orphans" task each pass or they accumulate forever.
3. **When the inline variant diverges from the primitive, decide.** §08 Trust on 0xkey inlined a larger `AttestationBadge` variant because the primitive was too small. Either promote the inlined version to the primitive, or delete the primitive — don't leave both. This is the main source of primitive-library rot.
4. **Name primitives by purpose, not shape.** `VerdictPill` (purpose) > `GreenPill` (shape). When the color system changes, shape names become lies.

### 0xkey's primitive inventory (reference template)

| Primitive | Purpose | Lesson |
|---|---|---|
| `Aurora` | Drifting 3-layer radial glow | Originally used on every section → now only CTA. **Signature effects lose meaning when used everywhere.** |
| `GridBeam` | 56px grid with radial mask | Cheap, reusable backdrop. Keep. |
| `SpotlightCard` | Cursor-tracking highlight | Good for card grids. |
| `Marquee` | Horizontal infinite scroll | Currently orphan. Delete or find use. |
| `FadeInView` | Intersection stagger wrapper | Keep — used everywhere. |
| `Button` | CTA | `rounded-xl h-12` baseline. |
| `VerdictPill` | ALLOW / DENY / CONSENSUS | Tokenized, shared across sections. |
| `AttestationBadge` | Cryptographic artifact display | Orphan risk — inline variant is used, primitive isn't. |
| `CliLine` | Terminal-style with `$` + `✓/✗` | Highly reusable. |
| `CopyableCommand` | Click-to-copy pill | Hero only. |
| `MobiusLoop` | SVG ribbon | Section-specific; no reuse expected. |
| `SectionDivider` | Thin gradient rule + mono label | Keep — used between all sections. |

For liberfi: expect a DEX-specific set (swap-route viz, pool card, slippage meter, chart-primitive) — identify them in Pass 1 and build as primitives, not inline.

---

## 7. Stack & plumbing

Defaults from 0xkey (change only with reason):

- **Next.js 14** App Router, TypeScript strict
- **Tailwind** + CSS variables — token-only, no hardcoded hex
- **framer-motion** — all choreographed animation
- **lucide-react** — the only icon set. No Heroicons, no Phosphor, no custom.
- **No other third-party runtime deps without review.** The 0xkey site has a very small dep tree on purpose.

---

## 8. Ship gates — the 57-item review

Before going public, run `/Users/witness/Desktop/Products/design-baseline/resources/review-checklist.md` end-to-end. Expect to find 5–10 issues. Common ones:

- Hardcoded colors that leaked in during composition
- Missing tabular on some stat
- Animation without reduced-motion guard
- Focus ring missing or below 2px
- Touch target under 44×44 on mobile
- Gradient type used somewhere it shouldn't be
- Section padding inconsistent
- An orphan primitive left in the inventory

Run on a11y tools (Lighthouse, axe) separately — target a11y ≥ 95.

---

## 9. What to install in Pass 1 (literal checklist)

```
[ ] design-baseline read + SKILL.md internalized
[ ] neutral-0..8 tokens defined
[ ] signal-primary (+ signal-secondary if justified) defined
[ ] verdict-allow / deny / require defined
[ ] DM Sans + JetBrains Mono + Instrument Serif wired via next/font
[ ] banned fonts verified absent from the tree
[ ] .tabular utility class defined
[ ] 8pt spacing tokens (or Tailwind custom spacing) set
[ ] rounded-2xl, rounded-full conventions agreed
[ ] ease curves [0.22, 1, 0.36, 1] as a shared motion token
[ ] globals.css reduced-motion guard in place
[ ] primitives/ui/ scaffolded with at least: Button, SectionDivider, FadeInView
[ ] decision: which 2 signal colors, with the rationale written down
```

Only after this is done does Pass 1 move into section-level composition.

---

*Sibling docs: `HOMEPAGE-METHODOLOGY.md` (how to think about the homepage itself), `ANTIPATTERNS-FROM-0XKEY.md` (specific failure modes with their fixes).*
