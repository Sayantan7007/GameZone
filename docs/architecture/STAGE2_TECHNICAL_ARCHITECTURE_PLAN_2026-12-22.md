# GameZone — Stage 2 Technical Architecture Plan

**Date:** 22 December 2026  
**Baseline commit:** `fb138d9994e4a45f69d84dde51d5070878fb3046`  
**Status:** Initial planning baseline; superseded by the final Stage 4 architecture document.

## 1. Current repository structure

The pinned production commit contains a compact static website:

```text
README.md
index.html
assets/
  GameZone_Circular_Badge_512.png
  GameZone_Wordmark_Dark.png
  GameZone_Wordmark_Light.png
  gamezone-approved-circular.svg
  pc-components/
    01_cpu_processor.webp
    02_graphics_card.webp
    03_motherboard.webp
    04_memory_ram.webp
    05_storage_ssd_hdd.webp
    06_power_supply.webp
    07_cpu_cooling.webp
    08_pc_case.webp
    09_case_fans.webp
```

Observed source characteristics:
- `index.html`: 458,737 bytes in the Git tree.
- One inline JavaScript block containing 68 named functions.
- 29 inline CSS blocks, approximately 194,299 CSS characters.
- 117 HTML IDs; the ID `category-modal-title` appears three times in the source.
- 43 physical category media mappings and five Digital Library media mappings.
- Nine local PC component WebP assets.
- No `package.json`, lockfile, test runner, build configuration or source directory in the pinned repository tree.
- No browser `fetch()`, XMLHttpRequest, IndexedDB, WebSocket, service-worker or hosted database integration was found in the inspected source. `localStorage` is used for theme preference.
- The current website is therefore a static, client-side planning/catalogue experience. Do not describe it as a live commerce platform or inventory-backed store.

## 2. Architecture recommendation

**Do not rewrite the whole website into a new framework as the first Stage 3 task.** The production build already works as a static Vercel site, and the highest-impact defects are media reliability, mobile overflow, copy hierarchy and CSS consistency. A framework migration would add risk before those problems are solved.

Recommended direction: retain static hosting and vanilla JavaScript, but separate the large page into predictable modules in a later, separately reviewed change. This preserves the current no-backend deployment model and keeps the existing flows working.

## 3. Proposed source structure

```text
/
  index.html
  README.md
  assets/
    brand/
    categories/
    pc-components/
    digital/
  css/
    tokens.css
    base.css
    layout.css
    components.css
    views/
      home.css
      catalogue.css
      builders.css
      performance.css
      digital.css
      about.css
  js/
    app.js
    state/
      navigation.js
      theme.js
      catalogue-state.js
    data/
      categories.js
      product-profiles.js
      digital-options.js
      builder-options.js
    components/
      modal.js
      product-card.js
      select-field.js
      toast.js
    features/
      catalogue/
      pc-builder/
      server-builder/
      performance-lab/
      digital-library/
      export/
  tests/
    smoke/
    data/
  docs/
```

This is a proposed target structure, not an existing folder tree. Do not move files until the dependency map and import order are confirmed.

## 4. Data boundaries

Keep the following data sets explicit and separate:

1. **Category metadata:** stable ID, display name, parent department, short description, image path, alt text and search keywords.
2. **Product reference profiles:** illustrative options, descriptive attributes and fit notes. These are planning profiles, not live stock, exact manufacturer SKU, current price or warranty confirmation.
3. **PC builder options:** CPU, GPU, motherboard, RAM, storage, PSU, cooler and case options, with the existing dependency rules kept in one module.
4. **Server / NAS builder options:** server and storage planning fields kept separate from the PC builder.
5. **Performance rules:** workload/resolution/refresh-rate priorities and the resulting brief, with no unsupported FPS benchmark claims.
6. **Digital Library options:** category, platform, account region, edition, validity and availability caveats. Do not model an item as purchasable or available unless a real fulfilment source exists.
7. **Brand assets and media:** local paths, licence record, source attribution where required, alt text, crop/ratio and approval status.

Do not merge image metadata into product-profile records. A category image is not proof that a particular SKU is sold.

## 5. State and interaction boundaries

- Navigation: one route/view controller with a single source of truth for active view.
- Theme: preserve the existing saved preference and verify both theme palettes after CSS consolidation.
- Catalogue: isolate search, department filtering, category detail and modal state.
- Builders: preserve dependency recalculation, selection state, summary generation, reset and export.
- Performance Lab: preserve workload and target selection; separate the setup state from the generated brief.
- Digital Library: keep planning-only options explicit and prevent labels from implying live inventory or checkout.
- Export: keep PDF/text generation isolated from UI rendering; verify generated output and reset/reload behavior.
- Media: one local image manifest, with no external Adobe short URLs in production.

## 6. Quality gates before any production release

### Source and static checks
- No duplicate IDs.
- No broken local asset paths.
- No unresolved external category image URLs in the production manifest.
- No console errors or unhandled promise errors.
- No accidental duplicate event listeners.
- All category names, descriptions and images map to the correct category.

### Interaction checks
- Main navigation and active state.
- Search and department filters.
- Category modal open, close, Escape and focus return.
- PC Builder selection, dependency updates, summary, reset and export.
- Server / NAS Builder selection, summary, reset and export.
- Performance Lab target input, generated brief and apply-to-builder path.
- Digital Library category and option selection.
- Theme persistence and contrast.
- Keyboard-only navigation and focus visibility.

### Responsive checks
- 320, 375, 390, 768, 1024, 1440 and 1728px viewport widths.
- No document-level horizontal overflow.
- Modal and dropdown bounds inside the viewport.
- Category cards maintain consistent image ratios and readable text.
- Touch targets remain usable on narrow screens.

### Release process
1. Make one focused change per PR or clearly separated commit group.
2. Run static checks and the affected interaction tests.
3. Test the full site in a preview deployment.
4. Re-run image and responsive audits.
5. Record exact commit SHA and deployment URL.
6. Promote to production only after the release checklist is passed and the user approves.

## 7. Explicit exclusions for this architecture phase

- No checkout, payment, user accounts, stock management or order fulfilment.
- No live price or benchmark claims without a reliable data source.
- No database or backend migration.
- No automatic Adobe Stock licensing.
- No Vite/React migration unless a later requirement demonstrates a concrete need.
- No production deployment from this planning branch.

## 8. Stage 3 starting sequence

1. Fix mobile header overflow and malformed heading spacing.
2. Fix failed image handling by replacing external short URLs with approved local assets.
3. Refine Performance Lab's entry flow while preserving all four current input dimensions.
4. Consolidate CSS into one canonical token layer without altering the accepted design.
5. Split JavaScript into modules only after a dependency map and regression tests exist.
6. Re-run the complete browser smoke suite and release checklist.


## Final architecture disposition

This was the Stage 2 planning baseline. It is superseded by docs/architecture/STAGE4_FINAL_DISCOVERY_ARCHITECTURE_2026-12-22.md, which records the approved discovery-only scope and final decisions. The static HTML/CSS/vanilla-JavaScript architecture is retained; no framework migration, database, account system, checkout or payment system is required.
