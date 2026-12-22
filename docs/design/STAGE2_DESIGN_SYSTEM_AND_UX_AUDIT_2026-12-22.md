# GameZone — Stage 2 Design System and UX Audit

**Date:** 22 December 2026  
**Baseline:** Production commit `fb138d9994e4a45f69d84dde51d5070878fb3046`  
**Branch:** `codex/gamezone-stage1-audit-2026-12-22`  
**Status:** Stage 2 research baseline; final closure and implemented outcomes are recorded in the addendum below.

## 1. Scope

Stage 2 continues from the Stage 1 production audit. It consolidates the live visual identity, current CSS token structure, category image research, first-visit copy checks, and priorities for the next implementation stage.

Evidence sources:
- Production `index.html` at the pinned baseline commit.
- Live-site design extraction from `https://gamezone-gilt-one.vercel.app/`.
- CSS token extraction from the production HTML.
- Browser smoke-test results recorded in `docs/audits/STAGE1_DISCOVERY_AUDIT_2026-12-22.md`.
- Better Design copy-comprehension checks for the home, catalogue, builder, Performance Lab, Digital Library and About views.

## 2. Current visual identity — extracted, not redesigned

The live-site extraction identified a dark presentation with the following current values:

| Role | Extracted value |
|---|---|
| Main background | `oklch(0.2475 0.0531 257.96)` |
| Main text | `oklch(1 0 0)` |
| Primary action | `oklch(0.5761 0.2286 262.35)` |
| Primary action text | `oklch(1 0 0)` |
| Muted text token | `oklch(0.5578 0.0373 256.81)` |
| Heading / display font | Century Gothic, Avenir Next, Futura, URW Gothic, Inter, Arial |
| Body font | Inter, Segoe UI, system-ui |
| Base radius | `18px` |
| Button radius | `10px` |
| Card radius | `17px` |
| Layout density | Compact |
| Surface material | Rich |

The extractor reported one dark theme. A separate browser smoke test confirmed the theme toggle changes the page and that the selected theme persists after reload. Therefore, the implementation must preserve the existing toggle behaviour and separately verify the light-theme token path during Stage 3.

### CSS consistency finding

The production HTML contains:
- 29 inline `<style>` blocks.
- 194,299 characters of CSS.
- Four `:root` blocks.
- 33 distinct root-level token names.
- Multiple conflicting values for shared token names across those root blocks.

Examples:
- `--cotton` appears as `#EDEBDD`, `#F7F9FC`, `#F6F8FC` and `#FAFBFD`.
- `--cherry` appears as `#810100` and `#246BFD`.
- `--serif` changes from Georgia to a Century Gothic / Avenir / Futura stack.
- `--wrap` changes from `1240px` to `1280px`.

These are not automatically visual defects because later declarations and theme selectors can override earlier ones. They are, however, a maintainability and regression risk. Stage 3 should identify the active token source and consolidate it carefully without changing the approved rendered appearance.

## 3. Copy-comprehension findings

The checks below are text-only. They are not visual, accessibility or usability-study sign-off.

| Screen | Result | Measured copy | Finding |
|---|---|---:|---|
| Home | Pass with minor | 39 words; ~16 sec | Reduce slightly to meet the 15-second explanation target. |
| Explore catalogue | Pass | 25 words; ~11 sec | No blocking copy issue. |
| PC / Server builders | Pass with minor | 43 words; ~20 sec | Spell out NAS as “Network Attached Storage” on first use; reduce the explanation burden. |
| Performance Lab | Revise | 48 words; 4 fields | One serious focus issue: four setup fields crowd the screen's main job. One minor timing issue. |
| Digital Library | Pass with minor | 70 words; ~23 sec | Reduce visible explanation to roughly 60 words and let the category cards carry the detail. |
| About GameZone | Pass with minor | 66 words; ~22 sec | Tighten the visible copy so it scans rather than reading like a paragraph. |

### Recommended copy changes for Stage 3

1. **Performance Lab:** retain the current workload and display-target capability, but make the primary job explicit. Consider a single “Set your target” entry action that reveals the four inputs in a focused panel, or an equivalent inline progressive-disclosure treatment. Do not remove any existing target options.
2. **Builders:** expand NAS to “Network Attached Storage” at first mention.
3. **Digital Library:** reduce the long introductory explanation and keep platform/region/edition/validity caveats close to the relevant option, not as a large opening paragraph.
4. **About:** remove repeated statements that already appear in the home and catalogue views.
5. **Home:** reduce the hero explanation by one short sentence or move secondary context below the primary action.

## 4. Category imagery direction

The candidate register and detailed search evidence are recorded in:
- `docs/research/STAGE2_IMAGE_RESEARCH_2026-12-22.md`
- `docs/research/STAGE2_IMAGE_CANDIDATE_REGISTER_2026-12-22.csv`
- `docs/research/CATEGORY_MEDIA_AUDIT_2026-12-22.csv`

Image selection rules:
- Use product-specific imagery for categories naming a specific device.
- Use broader lifestyle photography only for a parent department or setup inspiration, never as a substitute for the named product.
- Prefer clean landscape photography with a clear subject, neutral/dark environment where suitable, and enough negative space for responsive crops.
- Keep category-card aspect ratios and object scale consistent.
- Store approved production images locally in the repository, compressed and named by category; do not rely on fragile Adobe short URLs.
- Provide meaningful alt text for informative images; use empty alt only for genuinely decorative imagery.
- Avoid visible faces unless the category genuinely requires a person.
- Do not use branded game/platform marks or digital gift-card artwork in a way that implies official partnership, availability, denomination or regional compatibility.
- No Stock candidate may be integrated before the exact asset has been visually reviewed, rights/licensing confirmed and user-approved.

## 5. Logo / brand direction

The four concept directions are documented in `docs/brand/LOGO_CONCEPT_DIRECTIONS_2026-12-22.md`.

The Harbour G / Navigation Route concept remains the strongest recommendation for further refinement because it connects the GameZone name with navigation and can scale to an icon. It is not approved. The existing production logo must remain unchanged until the user selects and approves a direction.

## 6. Stage 3 implementation order

1. Fix the mobile header overflow at 375px and 390px; verify at 320px, 375px, 390px, 768px, 1024px, 1440px and 1728px.
2. Fix broken heading word spacing and review the home hero's text hierarchy.
3. Refine the Performance Lab's four-field entry flow without removing functionality.
4. Consolidate CSS token declarations only after identifying the active light/dark rules; preserve the current rendered identity.
5. Replace the 36 failed external category image URLs with approved local assets. Do not replace the three currently responding URLs blindly; inspect their actual content and suitability first.
6. Complete all five Digital Library image decisions; use no generic placeholder that implies a live digital offer.
7. Re-run the 89-image browser load test, verify alt text, then repeat the main browser flows and mobile layout checks.
8. Only after preview QA, prepare a separate production release for approval.

## 7. Explicit non-decisions

- No logo direction has been selected by the user.
- No Adobe Stock asset has been licensed or downloaded.
- No candidate image has been approved for production.
- No product SKU, India price, warranty or stock availability has been verified.
- No website source code, live deployment or production alias was changed in Stage 2.
- No new design system has been installed over the existing GameZone identity.

## 8. Stage 2 exit criteria

Stage 2 can be considered complete when:
- The full 48-category media audit and candidate register are current.
- Product-specific gaps are clearly marked rather than filled with misleading generic imagery.
- The active visual tokens and theme behaviour are documented.
- The six main views have copy-comprehension findings and an ordered correction plan.
- The user has a clear logo direction decision to make before any identity replacement.
- Stage 3 tasks can be implemented as small, reviewable changes on a separate branch.


## 9. Image preview review update

All 41 Adobe Stock candidate records have now received a preview-level visual decision: 23 shortlisted, nine conditional and nine rejected for their proposed categories. The nine existing local PC component assets have verified WebP signatures but still need visual review. The full decisions and reasons are recorded in the Stage 2 image research document and the candidate register. This is not user approval or a licence check.


## Stage 2 closeout addendum — final decisions

Stage 2 is closed for the approved discovery-platform scope. Research findings have been converted into implemented Stage 3 decisions and the final Stage 4 architecture.

- Canonical light-theme tokens in the final source: Cotton #FAFBFD, Cotton Deep #F3F6FA, Paper #FFFFFF, Ink #142033, Ink Soft #34445B, Muted #66758A, Line #E2E9F2, Cherry #246BFD, Maroon #1554D1 and Coral #FF624F. Dark-theme overrides remain.
- Four competing root token declarations were consolidated into one canonical light-theme block. The 34 key computed custom-property values matched before and after consolidation; this was a source cleanup, not a visual redesign.
- Final 48-category media treatment: 40 physical-category photographs, three deliberate pending-media treatments (Capture Cards, NAS and UPS & Power Backup), and five original Digital Library pictograms.
- All 41 Adobe Stock candidates received preview-level decisions: 23 shortlisted, nine conditional and nine rejected. None was licensed or downloaded. Pexels assets have separate creator/source/license records in the Stage 3 media register.
- The existing approved GameZone circular mark and light/dark wordmarks remain the production identity. Harbour concepts are archived, not selected for replacement.
- Whole-page Chromium verification after Stage 3 found 74/74 rendered images loaded, zero failed image requests, zero empty alt text on category/department/destination/product-card imagery, zero duplicate IDs and zero page errors. Seven viewport widths from 320px through 1728px had no horizontal overflow.

Earlier recommendations and non-decisions in this research document describe the Stage 2 baseline. The final decisions above and the Stage 3 implementation/QA report supersede those planning statements.
