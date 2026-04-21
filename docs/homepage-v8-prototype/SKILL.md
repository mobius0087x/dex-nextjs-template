---
name: liberfi-design
description: Use this skill to generate well-branded interfaces and assets for Liberfi, either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.
If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.
If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Fast facts

- **Product:** Liberfi — DEX-as-a-Service. 10-min deploy. 0.1% trade fee. Solana live; EVM/BSC soon.
- **Canvas:** pure black `#000`. **Signal:** fluorescent lime `#CAFD5C` (≤ 8% per viewport).
- **Fonts:** Barlow (display), Public Sans (body), JetBrains Mono (numerals/labels).
- **Radii:** card `16px`, pills `9999px`. **Motion:** 120–200ms, ease-out-quint.
- **Voice:** confident, terse, engineer-authored. Zero emoji. em-dash `—` and middle-dot `·`.

## Files to read when invoked

1. `README.md` — full system reference (content + visuals + iconography).
2. `colors_and_type.css` — tokens in CSS variable form. Import this first.
3. `ui_kits/marketing/`, `ui_kits/creator/`, `ui_kits/dex/` — ready component recreations to mine for patterns.
4. `preview/` — per-token cards if you need to eyeball a specific value.
5. `assets/` — logos (`logo-full.png`, `logo-single.svg`) and 23 feature SVGs.

## The rules you must not break

- Max 2 brand signal colors (lime primary + violet for crypto-artifact only). Verdict green/yellow/red/cyan are semantic, not brand.
- One gradient per section — Barlow italic on a single word in the H2. Nowhere else.
- Numerals always tabular (`font-variant-numeric: tabular-nums`).
- Every on-chain action shows trigger → pending (with ETA/blocks) → terminal. No bare spinners.
- Section padding `y = 112px`, uniform. Card inner `24px`. Grid gap `24px`.
- `useInView({ once: true })`. Never re-animate on re-scroll.
- No emoji. No feature-matrix tables. No tabs hiding paragraphs. No caption under a signature visual.
