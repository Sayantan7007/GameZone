# GameZone

GameZone is a technology discovery and planning platform for gaming, creator and computing hardware.

## What the site does

- Explore hardware and creator-tech categories.
- Build illustrative PC configurations across eight component groups.
- Plan server and Network Attached Storage (NAS) configurations.
- Generate a directional performance target brief.
- Explore digital-product categories for reference.

## Product boundary

GameZone is a discovery and planning experience, not an online store. It does not provide checkout, payments, accounts, live inventory, current prices, order fulfilment or guaranteed benchmark results. Product profiles are illustrative reference information and should not be treated as stock or purchase offers.

## Runtime

The current website is a static HTML, CSS and vanilla JavaScript application deployed on Vercel from GitHub. No backend or database is required for the approved scope. The theme preference is stored in browser localStorage.

## Project documentation

- Stage 1 discovery audit: docs/audits/STAGE1_DISCOVERY_AUDIT_2026-12-22.md
- Stage 2 image research: docs/research/STAGE2_IMAGE_RESEARCH_2026-12-22.md
- Stage 2 category media audit: docs/research/CATEGORY_MEDIA_AUDIT_2026-12-22.csv
- Stage 2 candidate register: docs/research/STAGE2_IMAGE_CANDIDATE_REGISTER_2026-12-22.csv
- Stage 2 design/UX audit: docs/design/STAGE2_DESIGN_SYSTEM_AND_UX_AUDIT_2026-12-22.md
- Stage 3 implementation and QA: docs/implementation/STAGE3_IMPLEMENTATION_SLICE_1_2026-12-22.md
- Stage 3 Pexels media register: docs/research/STAGE3_PEXELS_MEDIA_ASSET_REGISTER_2026-12-22.csv
- Final brand/interface system: docs/brand/FINAL_BRAND_AND_INTERFACE_SYSTEM_2026-12-22.md
- Final Stage 4 architecture: docs/architecture/STAGE4_FINAL_DISCOVERY_ARCHITECTURE_2026-12-22.md
- Stage 4 refinement changelog: docs/implementation/STAGE4_REFINEMENT_CHANGELOG_2026-12-22.md
- Stage 4 media register: docs/research/STAGE4_MEDIA_ASSET_REGISTER_2026-12-22.csv
- Stage 5 catalogue intelligence, slice 1: docs/implementation/STAGE5_CATALOGUE_INTELLIGENCE_SLICE_1_2026-12-22.md
- Stage 5 completion report: docs/implementation/STAGE5_COMPLETION_REPORT_2026-12-22.md
- Stage 5 checkpoint handover and new-chat prompt: docs/handovers/GAMEZONE_STAGE5_CHECKPOINT_HANDOVER_2026-12-22.md
- Stage 6 QA/pre-launch report: docs/implementation/STAGE6_QA_PRELAUNCH_REPORT_2026-12-22.md
- Stage 6 QA/pre-launch handover: docs/handovers/GAMEZONE_STAGE6_QA_PRELAUNCH_HANDOVER_2026-12-22.md
- Stage 7 launch/post-launch report: docs/implementation/STAGE7_LAUNCH_POSTLAUNCH_REPORT_2026-12-22.md
- Project stage tracker: docs/PROJECT_STAGE_TRACKER_2026-12-22.md

## Development and release

Keep changes on a dedicated branch, test in a preview deployment, run the responsive and interaction checks, and only then promote to production. See the Stage 4 architecture document for release gates.

## Quality assurance

Stage 6 pre-launch checks run locally against the same static source used for the protected Vercel preview. They do not deploy or alter production.

Requirements: Node.js 20 or later. Install the pinned development dependencies and Playwright Chromium once:

```sh
npm ci
npx playwright install chromium
npm test
```

- `npm run qa:static` compiles inline JavaScript, checks referenced local assets and verifies the nine PC-component WebP signatures.
- `npm run qa:stage6` runs the Chromium interaction/responsive suite and axe-core scans, then writes a detailed JSON result to `test-results/stage6-prelaunch.json`.
- Generated test output and installed dependencies are ignored by Git.

The suite is a pre-launch gate. It does not approve production release, confer image rights, or replace the required authenticated Vercel preview review. See `docs/implementation/STAGE6_QA_PRELAUNCH_REPORT_2026-12-22.md` for the execution evidence and outstanding release gates.
