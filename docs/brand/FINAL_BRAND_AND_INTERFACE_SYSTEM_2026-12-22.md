# GameZone — Final Brand and Interface System

**Decision date:** 22 December 2026  
**Status:** Final for the current discovery-platform release  
**Logo decision:** Retain the existing approved GameZone identity; no unapproved concept replacement.

## 1. Brand decision

The existing approved circular badge, light wordmark and dark wordmark remain the production identity. The four Harbour concept directions are retained as archived exploration only. They are not the approved logo and must not replace current assets without a separate brand approval.

Production assets:
- assets/gamezone-approved-circular.svg — scalable circular mark.
- assets/GameZone_Circular_Badge_512.png — raster badge.
- assets/GameZone_Wordmark_Light.png — wordmark for light surfaces.
- assets/GameZone_Wordmark_Dark.png — wordmark for dark surfaces.

Use the SVG for scalable contexts where supported. Use the matching wordmark variant for the actual surface. Do not redraw the wordmark with generated text or introduce a second logo system.

## 2. Interface palette

The Stage 3 token consolidation preserves the final computed light-theme values rather than reverting to older declarations. The canonical light token set is:

| Token role | Value |
|---|---|
| Cotton / page background | #FAFBFD |
| Cotton deep | #F3F6FA |
| Paper / primary surface | #FFFFFF |
| Ink / primary text | #142033 |
| Ink soft | #34445B |
| Muted text | #66758A |
| Line | #E2E9F2 |
| Strong line | #CCD6E4 |
| Cherry / primary action | #246BFD |
| Maroon / deep action | #1554D1 |
| Coral accent | #FF624F |
| Sand / blue-tinted surface | #EAF1FF |
| Navy surface | #10213A |
| Secondary navy | #172B48 |

The dark theme remains implemented through html[data-theme="dark"] overrides. Keep light and dark token roles semantically paired. Do not use the old #810100 cherry value from an earlier cascade as the current primary-action token.

## 3. Typography

- Display stack: Century Gothic, Avenir Next, Futura, URW Gothic, Inter, Arial, sans-serif.
- Body stack: Inter, Segoe UI, system-ui, -apple-system, BlinkMacSystemFont, Arial, sans-serif.
- Use the display stack for concise headings and the body stack for paragraphs, labels and controls.
- Avoid decorative typefaces, all-caps paragraph copy and oversized explanatory blocks.

## 4. Shape, spacing and surface rules

- Base radius: 18px.
- Button radius: 10px.
- Card radius: approximately 17px.
- Content wrap: 1280px.
- Base shadow: 0 16px 44px rgba(16,33,58,.08).
- Hover shadow: 0 22px 54px rgba(16,33,58,.13).

Use consistent card padding and image aspect ratios. Prefer one clear heading, short supporting copy and a visible next action. Avoid stacking multiple bordered containers inside one another without a clear information hierarchy.

## 5. Imagery rules

- Use category-accurate photography for physical hardware.
- Digital Library categories use the original local category pictograms; do not show generic gift cards, keys or platform logos that imply an offer or partnership.
- Three categories — Capture Cards, NAS and UPS & Power Backup — use deliberate category-specific pending-media treatments until a suitable cleared photograph is available. These are intentional fallbacks, not broken-image placeholders.
- Keep all informative category images labelled with meaningful alt text.
- Retain creator, source page and Pexels usage information in the Stage 3 media register. Do not place source credits on customer-facing cards unless a licence requires it.

## 6. Layout and interaction rules

- Mobile-first header: controls must remain visible and must not create horizontal document overflow.
- Catalogue cards: consistent image area, title, one-sentence scope and category label.
- Category detail: show the category's purpose before product options.
- Product detail: use relevant media only; digital details use the category pictogram.
- Performance Lab: explain the outcome first and reveal the setup fields through the accessible disclosure.
- Theme: retain the existing toggle and persisted preference.
- Focus: visible keyboard focus and descriptive accessible labels for interactive elements.

## 7. Explicit non-goals

No new mascot, esports shield, flames, animal emblem, controller cliché, RGB gradient system, rebrand or generated wordmark is introduced in this release. The Harbour G and other concept sketches remain non-production ideas.

## 8. Brand system exit statement

The current release has one approved production identity, one documented light/dark token system, defined type stacks, shape and layout rules, image policy and interaction conventions. Stage 3 does not depend on a new logo selection.
