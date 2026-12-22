> **Completion note:** This file records the first implementation slice. Stage 5 is now complete; use `docs/implementation/STAGE5_COMPLETION_REPORT_2026-12-22.md` for the final implementation and QA state, and `docs/handovers/GAMEZONE_STAGE5_CHECKPOINT_HANDOVER_2026-12-22.md` to resume in a new chat.

# GameZone Stage 5 — catalogue intelligence, slice 1

**Date:** 22 December 2026  
**Branch:** `codex/gamezone-stage5-catalogue-2026-12-22`  
**Scope:** Catalogue filters, comparison checklists and explicit PC compatibility feedback.

## Implemented

### Catalogue filters
- Added a physical/digital type filter alongside the existing department filters.
- Added A–Z and Z–A sorting alongside the recommended department order.
- Added Clear filters to reset search, department, type and sort together.
- Result counts report total, physical and digital categories.
- Catalogue count remains 48: 43 physical and five digital.

### Comparison guidance
- Category detail derives a comparison checklist from existing `compareBy` and `detailFields` data.
- The checklist appears before the reference option profiles.
- Clarifies that exact specifications depend on the exact model and must be checked with its manufacturer.
- Renamed the options section to **Reference option profiles** and clarified that these are illustrative product types, not exact listings, stock or live offers.
- No prices, SKUs, benchmark numbers, availability or unverified model claims were added.
- Removed 123 unused per-profile third-party image fields, including the remaining Adobe short URLs and stale external image references. Profile details continue to use the category's shared verified media, avoiding redundant and unused remote image URLs.

### PC Builder compatibility
- Added an accessible live compatibility status below the PC component selectors.
- Explains why a motherboard, RAM or case selection is cleared when it conflicts with another selected component.
- Shows positive CPU/platform, motherboard/memory and case/form-factor matches when available.
- Existing option filtering remains in place.

### Server / NAS planning guidance
- Added live planning notes below the four infrastructure selectors.
- Guidance covers server platform/ECC/drive bay/redundancy checks, NAS raw versus usable capacity and independent backup, end-to-end network throughput dependencies, and UPS watt-load/runtime sizing.
- The notes are contextual checks, not hardware certification or a sizing calculator.

### Side-by-side reference comparison
- Added a compare control to each reference profile, with a maximum of three profiles selected at once.
- Comparison aligns available specification rows and displays **Not specified** rather than guessing when a value is absent.
- Added clear-comparison behaviour, selection-limit feedback and a horizontally scrollable table for narrow screens.

## Local regression evidence

Chromium / Playwright checks against the development branch:
- 48 categories displayed; 43 physical and five digital.
- Digital filter returned five; physical filter returned 43.
- A–Z and Z–A sorting returned correctly ordered results.
- Clear filters restored all 48 categories.
- All 48 category detail views opened and showed comparison checklists.
- All 151 reference profile detail views opened successfully.
- Side-by-side comparison: three selections rendered a specification table; a fourth selection was disabled; deselecting re-enabled selection; Clear comparison removed the table.
- Intel LGA1700 + DDR4 motherboard + DDR4 RAM produced matching guidance.
- DDR4 RAM was disabled for a DDR5 motherboard; changing board type cleared the old RAM and explained why.
- Changing Intel LGA1700 to AMD AM5 cleared an incompatible motherboard with an explanation.
- Changing an AM5 Mini-ITX board to an ATX board cleared a Mini-ITX-only case with an explanation.
- 86/86 rendered images loaded; zero failed requests and zero uncaught browser errors.
- No horizontal overflow at 320, 375, 390, 768, 1024, 1440 or 1728px.

## Remaining Stage 5 work

1. Audit profile records for completeness and remove duplicate or vague entries.
2. Expand model-neutral specification fields where verified from primary manufacturer documentation.
4. Improve Server/NAS compatibility guidance and complete builder dependency tests.
5. Complete accessibility and keyboard checks for the new controls.
6. Finish preview and production regression before release.

Live product feeds and exact model-level price/specification claims remain out of scope until verified source data and usage terms are available.

## Release status

Development branch only. Production has not been changed. Merge and deployment remain gated on complete Stage 5 regression.
