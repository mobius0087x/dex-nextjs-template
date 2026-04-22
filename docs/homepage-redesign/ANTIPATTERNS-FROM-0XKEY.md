# Antipatterns From 0xkey

Specific failure modes the 0xkey homepage went through, and the fix that shipped. Each entry is a concrete thing to not repeat.

Read after `HOMEPAGE-METHODOLOGY.md` and `DESIGN-SYSTEM-BOOTSTRAP.md`.

---

## 1. The cluttered hero

**Symptom**: Hero with H1 + subhead + decision feed + marquee chain strip + 2 CTAs + logo wall. "Show everything the product does" compressed into viewport 1.

**Why it fails**: The first screen gets 1.5 seconds of attention. 6 competing elements means the viewer processes none of them. Every element dilutes every other element.

**0xkey fix**: Hero reduced to H1 (one line, display italic on one word) + 2 CTAs + one CLI command. That's it. Backdrop is `GridBeam` + noise only. User's words: **"首屏不要累赘, H1 + CTA 够了."**

**Rule**: If your hero has more than 4 visual elements (including H1, subhead, CTA pair as 1 element, backdrop as 1 element), cut until it doesn't.

**Liberfi application**: a DEX hero's temptation will be: swap widget + chart + price ticker + pool feed + 2 CTAs. Pick ONE. Either a real swap widget (functional), OR a headline (aspirational), not both. 0xkey chose aspirational + one CLI; a DEX could choose functional + nothing else, but never both at full volume.

---

## 2. Aurora / effect-on-every-section

**Symptom**: A signature atmospheric effect (Aurora gradient, particles, grid glow, mesh) applied as a backdrop to multiple sections. "It looks cool, let's use it a lot."

**Why it fails**: A signature effect is signature *because* it's rare. Applied everywhere, it becomes the new baseline, and the site has no signature.

**0xkey fix**: Aurora was originally on Hero + CTA + one middle section. Reduced to CTA bookend only. Hero uses GridBeam; middle sections use their own signature visuals.

**Rule**: An atmospheric effect lives in **at most one place** on the homepage, unless there's a narrative reason for repetition (e.g., bookends).

**Liberfi application**: whatever glow / mesh / animated gradient you add — restrict to one section. The homepage's other sections must earn their visual weight through composition, not shared atmosphere.

---

## 3. The 12-row comparison matrix

**Symptom**: "vs competitor" shown as a table: us ✓ / them ✗ × 12 rows.

**Why it fails**: Tabular comparison reads as defensive. Small items dilute large items. And nobody reads 12 rows on a marketing page.

**0xkey fix**: Collapsed to **3 brutalist claim panels**, each a single differentiator:
1. "We publish the running binary."
2. "Keys never leave hardware."
3. "Agent-native from day one."

Huge `font-display italic` indices (5.5rem, aurora gradient) on the left; claim + 2 supporting 1-line positions on the right.

**Rule**: Pick the **3 biggest** differentiators. Present them at poster scale. 4 is OK, 5 is the max, never more.

**Liberfi application**: the "vs Uniswap / Jupiter / 1inch" section will want to be a feature matrix. Resist. Pick 3. Example form: "3 things no other DEX-creator does" — each panel is a poster-scale claim, not a checkbox row.

---

## 4. Copy walls with tabs

**Symptom**: A section with 3 tabs (e.g., "Secure / Flexible / Performant"), each tab containing 4–6 sentences of explanation. Total: 12+ sentences behind clicks.

**Why it fails**: Nobody clicks the tabs. The first tab's copy is also too long to read. The tab mechanism signals "we have too much to say and couldn't decide."

**0xkey fix**: Section §09 Scale was originally the 3-tab "Secure / Flexible / Performant" wall. Replaced with 4 big-number tabular stats (`P99 latency`, `uptime`, etc.) + a thin mono attribute strip underneath (`· reproducible builds · AWS Nitro · passkey auth · MCP-native ·`). Zero paragraphs.

**Rule**: If a section's content is "we do 3 things well," show them as 3–4 **stat-scale numerals** or **one-line claims**, not paragraphs. Tabs on a homepage are almost always wrong.

**Liberfi application**: the "why liberfi" section wants to be tabbed. Don't. 4 stats + one mono attribute strip is the shape.

---

## 5. Per-card code blocks below a list

**Symptom**: Section showing "SDK / REST / MCP / Webhooks" with each card having its own code snippet (total: 4 code blocks, all doing roughly the same thing).

**Why it fails**: 4 code blocks is 4× the visual weight of the actual claim (that you have 4 integration surfaces). The claim gets lost.

**0xkey fix**: ONE live `CliLine` terminal demo at the top of the section header, and 4 surface cards below as link rows (click → docs). The CLI demo carries the "it's real, here's the install command" weight; the cards do link-navigation, not demonstration.

**Rule**: One demo per section, max. If you have 4 surfaces, show 1 canonical invocation, not 4 parallel ones.

**Liberfi application**: "swap / add liquidity / create pool" SDK-entry-point section — one code block at the section header, not one per feature.

---

## 6. Signal color inflation

**Symptom**: Starting with 3 brand colors (e.g., cyan + violet + blue), all used as accent / CTA / signal color in various places.

**Why it fails**: The third color erodes the meaning of the first two. The viewer can't tell which color means "primary CTA" vs "live" vs "cryptographic" because they're all used similarly somewhere.

**0xkey fix**: Cut from 3 to 2. Cyan = live / CTA / ALLOW / primary signal. Violet = cryptographic artifacts only (attestation, codeHash, CONSENSUS). `--brand-blue` retained as legacy alias scheduled for deletion.

**Rule**: 2 signal colors is correct. 1 is fine (many great sites). 3+ requires a written reason beyond "it looks richer."

**Liberfi application**: a DEX will be tempted to use 3+ colors (price-up green, price-down red, brand accent, maybe a "earn"/"yield" gold). Keep the semantic verdict colors (allow/deny/require) separate from the brand signal color. The brand signal color should be 1 or 2, max.

---

## 7. Orphan primitive accumulation

**Symptom**: `components/ui/` has primitives that were used early then replaced. Nobody deletes them because they "might be useful later."

**0xkey state** (captured in `DESIGN_NOTE.md` §7):
- `AttestationBadge.tsx` primitive orphaned (§08 Trust inlines its own larger variant)
- `Marquee.tsx` not mounted anywhere (was in Hero before the Hero cleanup)
- `ProductModules.tsx` no longer imported — delete
- `ShowcaseSection.tsx` has unused `ArrowGlyph` + dead card fields from pre-carousel era

**Why it fails**: orphans become "documentation debt" — future devs read the primitive and assume it's in use, and build on patterns that don't actually exist in the site.

**Rule**: Every pass ends with a 15-minute orphan audit. Grep for every file in `components/ui/`. If it's imported zero times, delete. No "might need later" exceptions.

---

## 8. Entirely code-composed — the "千篇一律 risk"

**Symptom**: The site is 100% composed in code. Möbius ribbon, pipeline animation, autonomous action log, brutalist compare panels, hairline primitives grid — all beautifully tokenized, all flat SVG / CSS / JSX.

**Why it fails**: After 8–11 sections of pure composition, the site develops a sameness. Every section feels like the same person's code sketch, because it is. Viewer fatigue sets in around §06.

**0xkey fix (in Pass 3)**: `IMAGERY_BRIEF.md` commissioned 3 editorial assets to break the composed uniformity:
1. **Nitro enclave wireframe** (blueprint-style, hairline, §08 Trust) — the "hardware real" moment the site was missing
2. **Editorial CTA backdrop** (§10 Ship) — replaces "Aurora + GridBeam + noise stack" with ONE signature image
3. **Section divider plates** (×2, full-bleed) — between signature-section transitions

Style constraints: strict token palette, hairline / wireframe / blueprint / dithered grayscale, NO photoreal stock, NO people, one concept per image.

**Rule**: Plan for 2–4 commissioned editorial assets in Pass 3. Not glossy marketing images — dev-infra / blueprint / editorial-poster style, same palette as the site, one concept per asset. Placed at section transitions and at the bookend CTA.

**Liberfi application**: same risk applies. The fix is probably different imagery content (liberfi is not "dev-infra dark-mode enclave tone" — think about what the right editorial language is), but the **brief-as-process** is the same. Write the imagery brief after tokens/geometry are locked.

---

## 9. Decision feed / "live data" on the hero

**Symptom**: Hero shows a simulated live feed ("User X just swapped Y for Z...") to imply activity.

**Why it fails**: It's obviously fake on first load (nothing's actually happening), the motion competes with the H1, and it commits the site to ongoing-data-integration work that's out of scope for marketing.

**0xkey fix**: Decision feed moved out of hero, became the **single-card carousel in §02 Live**, with 3 scripted actors (Trader / Treasury / Bot) — each a human-readable sentence, not a `from → to` mono snippet. 6s autoplay, pauses on hover, reduced-motion disables autoplay.

**Rule**: "Live" activity belongs in a dedicated section (§02-ish), not the hero. The activity should be narrative (human sentences with glyphs), not tickers.

**Liberfi application**: any "recent swaps" / "trending pairs" ticker — put in its own section, make it narrative, not a firehose. Or don't ship it at all in v1.

---

## 10. Motion: two languages per section

**Symptom**: A section has scroll-in stagger + hover wobble on cards + cursor-tracking glow + entry icon rotate. Each one on its own is fine; together the section feels nervous.

**0xkey rule**: **One motion beat per section.** §04 Primitives has entry (iris → sweep → stagger) + hover (cyan underline slide + rotate + radial glow). That's already at the edge — but they're in different interaction phases (entry vs hover), so they don't overlap in time. They do not also get a scroll-triggered shimmer, for example.

**Rule**: Catalogue each section's motions by phase (entry / hover / scroll / ambient). At most one per phase. If two proposals compete, pick one.

---

## 11. Re-animating on re-scroll

**Symptom**: `useInView(ref, { once: false })` — elements re-trigger their entry animation every time they scroll into view.

**Why it fails**: Makes the site feel janky on second pass. Viewer scrolls up to re-read something, sees the animation re-play, and it feels broken.

**0xkey rule**: **Always `once: true`.** Use `margin: "-100px 0px"` to trigger slightly before the element enters viewport.

---

## 12. Generic stacked-island grids

**Symptom**: A 4-up grid of independent cards (e.g., 4 audit firm logo cards) each with their own border, rounding, and padding.

**Why it fails**: 4 independent islands read as "4 separate things" when the intent is "4 items in one list." The viewer's eye has to re-orient for each card.

**0xkey fix**: §08 Trust's audit firm list — was 4 island cards, became a **unified tabular grid with internal dividers**. Single outer border; 1px hairline dividers between rows. Reads as "one table of auditors" not "four audit cards."

**Rule**: When the content is 3+ parallel items of the same kind, strongly prefer one unified table / grid with internal dividers over N independent cards.

---

## 13. The "explain the signature visual" caption

**Symptom**: Under the Möbius ribbon, a caption like "This ribbon represents the single trust root shared by both products..."

**Why it fails**: The caption admits the visual isn't working. If you need to explain it, it failed. Worse: the caption consumes the interpretive work the viewer should be doing.

**0xkey rule**: The signature visual stands alone, with at most a trust-root pill label beneath it ("Shared trust root · AWS Nitro · reproducible build · attestation."). That's a labeling artifact, not a caption.

**Rule**: A signature visual that needs a caption to be understood is a failed signature visual. Iterate the visual until the caption is unnecessary, or cut the visual.

---

## 14. Custom animations without a reduced-motion guard

**Symptom**: A new motion component ships with `animate` / `transition` blocks but no `useReducedMotion()` check.

**0xkey rule**: Motion components are written with the guard from the first commit. There is no "I'll add a11y later." The pattern:

```tsx
import { useReducedMotion, motion } from "framer-motion";

export function MyThing() {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 12 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px 0px" }}
      transition={reduce ? { duration: 0 } : { duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      ...
    </motion.div>
  );
}
```

Plus the global `prefers-reduced-motion` CSS guard in `globals.css` as the belt-and-suspenders layer.

---

## 15. Gradient type beyond the one allowed accent

**Symptom**: Body headings, CTAs, eyebrows using gradient text fills. "Looks premium."

**0xkey rule**: Gradient type is **allowed exactly once per section**, in the one Instrument Serif italic accent word in the h2. Nowhere else. Every other piece of type is solid color. If you see a second gradient, reject.

---

## Quick scan checklist

When reviewing a liberfi homepage PR, scan for these:

```
[ ] Hero has more than 4 visual elements → cut
[ ] Aurora/atmospheric effect on more than 1 section → cut
[ ] Comparison/matrix with more than 4 rows → collapse to 3 panels
[ ] Section using tabs for content → convert to stats / stripes
[ ] 3+ code blocks in one section → consolidate to 1
[ ] 3+ brand signal colors in tokens → cut to 2
[ ] Motion component without useReducedMotion → reject
[ ] once: false in useInView → change to once: true
[ ] Gradient type outside the one italic accent → reject
[ ] Caption explaining a signature visual → iterate the visual
[ ] 4-up card island grid for parallel items → unify as tabular grid
[ ] New primitive used only once → keep inline, don't promote yet
[ ] Orphan primitives in components/ui/ → delete
```

This is the 15-minute pre-review pass before asking for a deeper review.

---

*Sibling docs: `HOMEPAGE-METHODOLOGY.md` (how to think), `DESIGN-SYSTEM-BOOTSTRAP.md` (what to install first).*
