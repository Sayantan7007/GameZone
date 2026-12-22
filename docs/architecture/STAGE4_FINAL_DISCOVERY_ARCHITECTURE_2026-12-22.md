# GameZone — Stage 4 Final Architecture and Product Specification

**Decision date:** 22 December 2026  
**Approved scope:** Discovery and planning platform  
**Implementation baseline:** Static HTML, CSS and vanilla JavaScript on Vercel  
**Status:** Final architecture decision for the current product scope

## 1. Product definition

GameZone is a technology discovery and planning platform. It helps visitors explore gaming and creator hardware, assemble illustrative PC and server/NAS configurations, understand performance targets, and compare digital-category options.

It is **not** an online shop or fulfilment system. The current scope excludes checkout, payment processing, customer accounts, order management, stock control, live prices, delivery promises and retailer integrations. The interface must not imply that a displayed product is in stock or purchasable through GameZone.

## 2. Final feature boundary

| Area | In scope | Explicitly out of scope |
|---|---|---|
| Explore | Departments, category catalogue, search, category detail | Live retailer inventory |
| PC Builder | Eight component groups, compatibility guidance, selection, summary, reset and export | Guaranteed compatibility, real-time pricing or FPS benchmark claims |
| Server / NAS Builder | Four planning groups and configuration summary | Enterprise quote, procurement or capacity guarantee |
| Performance Lab | Workload, resolution, refresh-rate and optional application inputs; generated target brief | Benchmark database or guaranteed frame rates |
| Digital Library | Five category groups and illustrative option details with region/validity caveats | Key sales, account sales, top-ups, wallet fulfilment or platform affiliation |
| About | Explain purpose, approach and limitations | Claims of being a retailer or authorised reseller |

## 3. Runtime and deployment architecture

- **Frontend:** one static index.html application with CSS and vanilla JavaScript.
- **Hosting:** Vercel static deployment connected to GitHub.
- **Backend:** none required for the approved scope.
- **Persistence:** browser localStorage only for the existing theme preference. Builder state is session/client-side unless explicitly exported by the visitor.
- **Network dependencies:** category photography currently includes Pexels CDN URLs; all source and creator records are retained in the asset register. The five Digital Library category illustrations are local inline SVG/pictograms. Nine PC component images are local WebP files.
- **No server-side secrets:** no credentials, API keys, payment data or personal information should be embedded in the client bundle.

Do not migrate to React/Vite, add a database or introduce serverless APIs without a specific requirement that cannot be met by the static architecture.

## 4. Information architecture

Primary views:
1. Home / destination overview.
2. Explore catalogue.
3. PC Builder.
4. Server / NAS Builder.
5. Performance Lab.
6. Digital Library.
7. About GameZone.

The main navigation is the source of truth for view switching. Category detail is an in-context modal/detail state within Explore, not a separate commerce route. Digital Library remains a discovery and planning view.

## 5. Data model boundaries

Keep records separate even while they are embedded in the single HTML file.

### Category
- id: stable, unique slug.
- name: display name.
- department: parent group.
- scope: concise explanation of what belongs in the category.
- type: physical or digital.
- media: image or pictogram reference.
- alt: informative image description.
- keywords: search terms.

### Product reference profile
- id, title, tier, summary, specs, fitNotes and image.
- Mark all illustrative examples as reference profiles.
- Do not add unverified SKUs, prices, warranty terms, stock status or seller claims.

### Builder state
- PC: CPU, GPU, motherboard, RAM, storage, PSU, cooling and case.
- Server/NAS: retain the four current planning slots and their dependency rules.
- Store selected IDs, not copied display strings, so a later data refresh cannot silently desynchronise selections.
- Validate dependency changes and show a clear reason when a selection is reset or incompatible.

### Performance target
- Workload, resolution, refresh rate and optional application.
- Output is a planning brief and directional recommendation, not a measured benchmark.

### Digital option
- Category, platform, region, edition, validity and descriptive notes.
- Never imply a code, subscription, currency or gift card is available for sale or redeemable in a particular region unless independently verified.

### Media record
- Category key, source page, creator, source URL, usage terms, acquisition date, local path or CDN URL, alt text, crop, dimensions and review status.
- A media record is not a product or SKU record.

## 6. State and interaction contracts

- Navigation changes the active view and updates its accessible current-state indication.
- Theme toggle persists the selected theme and supports both light and dark contrast.
- Search and department filters must not erase unrelated builder state.
- Category detail opens from the category card; product detail opens from a product card; Back returns to the category's product list.
- PC and Server/NAS builders must preserve selection, dependency updates, summary, reset and export behaviour.
- Performance Lab disclosure must retain all four existing inputs and the current brief-generation logic.
- Digital Library selection is informational only; it must not expose checkout-like calls to action.
- All interactive controls must be keyboard operable, have visible focus, and expose meaningful accessible names.

## 7. Security, privacy and reliability

- Collect no personal data in the approved discovery scope.
- Do not add authentication, payment or account credential collection.
- Treat all user-entered text as untrusted; escape it before rendering into HTML.
- Do not store sensitive data in localStorage.
- Do not embed private API keys in HTML or JavaScript.
- Use HTTPS media URLs and meaningful alt text.
- Monitor external media requests; where a source fails, use a designed category-specific fallback rather than an unrelated image.
- Preserve source/creator and usage records for all third-party media.

## 8. Repository and maintainability plan

The current single-file deployment is intentionally retained to avoid a high-risk rewrite. The following logical boundaries are the approved future organisation if the file is modularised:

- assets/brand/, assets/categories/, assets/pc-components/, assets/digital/
- css/tokens.css, css/base.css, css/layout.css, css/components.css, css/views/
- js/app.js, js/state/, js/data/, js/components/, js/features/
- tests/smoke/, tests/accessibility/, docs/

Do not create empty folders or perform a mechanical file move as a substitute for modularisation. A future extraction must be incremental, preserve execution order, and pass the same regression suite before merge.

## 9. Quality and release gates

A release is acceptable only when:
- no duplicate HTML IDs;
- no failed image requests in the tested page flows;
- no empty alt attributes for informative category images;
- no uncaught browser errors;
- all five non-home views navigate;
- category modal and product detail open/back work;
- PC Builder and Server/NAS Builder selection/reset work;
- Performance Lab generates the target brief;
- Digital Library category and option selection work;
- theme preference persists after reload;
- 320, 375, 390, 768, 1024 and 1440px layouts have no document-level horizontal overflow;
- production URL returns HTTP 200 after deployment.

## 10. Decision log and deferred work

**Accepted:** static discovery architecture, no backend, no commerce, existing client-side builders, existing theme persistence, incremental maintenance.

**Deferred by design:** framework migration, database, account system, checkout, payments, inventory, live pricing, benchmark API, product feed integrations, local vendoring of all Pexels media.

**Reason:** none is required to deliver the approved discovery experience. Adding them would introduce cost, security and operational obligations without a verified product requirement.

## 11. Stage 4 exit statement

Stage 4 is complete for the approved discovery scope. The product boundary, information architecture, data boundaries, state contracts, security/privacy posture, runtime, deployment model, maintainability direction and release gates are now explicit. Any future scope expansion requires a new decision and a revised architecture record.


## Stage 4 refinement addendum — 22 December 2026

The final implementation now follows these clarified interaction contracts:

- Each PC or Server/NAS component has one primary selection control. Secondary optional detail selectors are removed; CPU/platform, motherboard/memory and case/form-factor compatibility checks remain active.
- Display resolution and budget are free-entry planning inputs. Performance Lab resolution and refresh/frame-rate targets are also free-entry inputs.
- Editing the PC target updates the build purpose and component-priority guidance. The planner does not silently replace a user's selected parts; hardware selection remains explicit.
- Builder tab surfaces are consistent across light/dark themes, with visible slot counts and no status pills.
- Platform marks and Digital Library pictograms render with sufficient contrast in both themes.
- Media fallbacks are category-specific. Capture Cards, NAS and UPS now use embedded reference imagery; source and usage status is recorded in the Stage 4 media register.

Implementation and regression evidence: docs/implementation/STAGE4_REFINEMENT_CHANGELOG_2026-12-22.md. This is a Stage 4 closure refinement, not a Stage 5 feature expansion.


## Stage 4 refinement release status

The screenshot-driven refinement addendum is merged and live in production. PR #6 production commit: b3e3a1bde34fd561846d4c06a1fdd2790c0c98b5. Production Vercel deployment dpl_B9zyUrsRRjrXXzEAFURP4mdra5QG is READY; public alias gamezone-gilt-one.vercel.app returned HTTP 200. The final production regression results are documented in docs/implementation/STAGE4_REFINEMENT_CHANGELOG_2026-12-22.md. Stage 5 and Stage 6 remain future planning only.
