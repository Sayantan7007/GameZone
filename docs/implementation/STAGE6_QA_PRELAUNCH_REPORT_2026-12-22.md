# GameZone — Stage 6 QA and pre-launch report

**Checkpoint:** 22 December 2026  
**Stage:** 6 — QA and pre-launch  
**Status:** QA execution complete on a dedicated development branch; production release is **NO-GO** until the recorded release gates are cleared.  
**Repository:** https://github.com/Sayantan7007/GameZone  
**Stage 5 base:** `codex/gamezone-stage5-catalogue-2026-12-22` at `e5e5ba657972b0483d84650cc8ea0803e0e14ed5`  
**Stage 5 PR:** https://github.com/Sayantan7007/GameZone/pull/7  
**Stage 6 branch:** `codex/gamezone-stage6-qa-prelaunch-2026-12-22`

## 1. Scope authority

The original seven-stage execution plan in `docs/audits/STAGE1_DISCOVERY_AUDIT_2026-12-22.md` defines Stage 6 as **QA and pre-launch**. Its scope is automated/static checks, real browser journeys, responsive/theme/accessibility/performance checks, source/licence review and a release checklist. Stage 7 is separately defined as launch and post-launch.

This stage therefore adds a repeatable QA harness and a pre-launch evidence report. It does not introduce product features, migrate the static architecture, repair deferred general bugs, merge Stage 5, or deploy to production.

## 2. Execution environment and source

- Application source tested: the exact Stage 5 application commit `e5e5ba657972b0483d84650cc8ea0803e0e14ed5`.
- Stage 6 branch was created directly from that Stage 5 head. Its application source remains unchanged; additions are test tooling and project documentation.
- Vercel Stage 5 preview deployment `dpl_8BU8LDYTzouWNcrhRA9tHsX9Y94Z` was `READY` and mapped to the exact branch/commit above.
- A temporary protected-preview share URL was used to run the browser smoke test against the real Vercel preview. The share URL itself is intentionally not recorded here.
- Production remains on `main` commit `a6de8ba97b7daaa0264d52caa5405335fa5f0178`. No production deployment or merge was performed.

**Toolchain:** Node.js 24.22.3, Playwright 1.66.1, Chromium 161.0.8219.4, axe-core 4.10.3.

## 3. Repeatable QA harness

Added:
- `tests/static-prelaunch.mjs` — compiles inline application JavaScript, checks referenced local assets and verifies the RIFF/WEBP signatures of all nine local PC-component image assets.
- `tests/stage6-prelaunch.mjs` — Chromium end-to-end, responsive and axe-core regression suite.
- `package.json` and `package-lock.json` — pinned development dependencies and QA commands.
- `.gitignore` — excludes `node_modules/`, `test-results/` and Playwright reports.
- README QA instructions.

Run from a clean checkout (Node.js 20+):

```sh
npm ci
npx playwright install chromium
npm test
```

The test suite writes the detailed machine-readable browser result to `test-results/stage6-prelaunch.json`. The generated JSON is intentionally ignored by Git; this report captures its results.

## 4. Automated and browser regression results

### Static checks

**3/3 passed:**
- Inline JavaScript: one inline script block parsed successfully; zero syntax errors.
- Referenced local assets: one literal local asset reference found; no missing files.
- Local PC-component media: all nine WebP file signatures valid.

### Chromium end-to-end

**327 passed / 1 failed.** The one failing check is the serious contrast violation described in Section 6; it remains a release gate rather than an unrecorded exception.

Coverage:
- 48 catalogue categories opened; 43 physical and five digital.
- Physical and digital filters returned 43 and five categories respectively.
- A–Z and Z–A sorting passed; empty-search state passed; Clear filters restored all 48.
- All 48 category detail views opened and exposed the category comparison checklist.
- All 151 reference-profile detail views opened; all 151 displayed the exact-model verification checklist.
- Six model-specific monitor profiles exposed official manufacturer specification links.
- Three-profile comparison, fourth-selection disable, deselection recovery and Clear comparison passed.
- Category modal Escape close, focus restoration and first/last focus wrap by Tab and Shift+Tab passed.
- PC Builder: eight component selectors; CPU/platform, DDR memory and motherboard/case form-factor mismatch, explanation and recovery tests passed; reset cleared all eight.
- Server/NAS Builder: four selectors; server, NAS, network and UPS planning guidance appeared; reset cleared all four.
- Performance Lab: progressive disclosure opened, a 4K UHD / 240Hz creator brief generated and follow-on actions appeared.
- Digital Library: five categories; four options in the tested category; pointer and keyboard selection passed.
- Theme preference persisted after reload.
- No duplicate runtime IDs, missing image alt attributes, unnamed buttons, or unlabeled form controls.
- No uncaught page errors, browser console errors or failed network requests in the local Chromium run.

### Responsive regression

No document or body horizontal overflow at any tested width:

| Viewport width | Document width | Body width | Result |
|---:|---:|---:|---|
| 320px | 320px | 320px | Pass |
| 375px | 375px | 375px | Pass |
| 390px | 390px | 390px | Pass |
| 768px | 768px | 768px | Pass |
| 1024px | 1024px | 1024px | Pass |
| 1440px | 1440px | 1440px | Pass |
| 1728px | 1728px | 1728px | Pass |

### Image audit

- Local Chromium suite: 86/86 rendered images loaded; zero failed image requests.
- Real Vercel preview smoke test: 90/90 rendered images loaded; zero failed image requests.

The different counts represent the two different browser runs/states. The preview smoke test included four additional image elements present in its full navigation journey.

### Accessibility scans

Fourteen axe-core scans were run across Home, Explore, Build, Performance Lab, Digital Library, About, catalogue filters, category detail, profile comparison, product detail, generated Performance Lab output and Digital Library option selection.

- Thirteen scans returned zero violations.
- The generated Performance Lab result state returned one serious `color-contrast` violation.
- Some scans also had an axe `incomplete` count where automated background resolution is inconclusive. Incomplete items are not counted as violations and still require visual review where relevant.

### Performance sample

One real Vercel preview navigation sample (desktop Chromium, 1440×900):
- Response start: 33ms
- DOMContentLoaded: 169ms
- Load event: 174ms
- First paint / First Contentful Paint: 248ms
- Main navigation transfer size: 203,047 bytes
- 12 resource entries observed

These are single-run observations, not a cross-device benchmark or a performance service-level guarantee.

## 5. Real Vercel preview smoke test

The protected preview was accessed using a temporary Vercel share link and returned HTTP 200.

Verified on the deployed preview:
- All five non-home routes navigated.
- Catalogue rendered 48 categories.
- Category detail modal opened and exposed six profiles in the tested category.
- PC Builder exposed eight selectors; Server/NAS Builder exposed four.
- Performance Lab input disclosure and brief generation worked.
- Digital Library rendered five categories.
- 90/90 images loaded.
- No browser page errors, console errors or failed requests.
- No horizontal overflow at 320, 375, 390, 768, 1024, 1440 or 1728px.

The original smoke test above was against the exact Stage 5 application SHA. The final Stage 6 branch preview was then checked as well:
- Deployment: dpl_CCyyqktKTdBfP1oWWbHftB6kBdFH — READY.
- Preview URL: https://gamezone-c5r732aeo-sayantan721139-3018.vercel.app
- Git source: codex/gamezone-stage6-qa-prelaunch-2026-12-22 at 5c178e8b84033213e0d9279e7e1529afdd9f4c5d (the PR #8 head at the time of that deployment).
- The protected preview returned HTTP 200. All five non-home routes navigated; 48 categories, the first category detail with six profiles, eight PC selectors, four Server/NAS selectors, Performance Lab brief generation and five Digital Library categories were verified.
- 90/90 rendered images loaded; no browser/console errors or failed requests; no horizontal overflow at all seven tested widths.
- The deployed generated Performance Lab state reproduced the same single serious axe-core color-contrast violation on #perf-refresh-help (3.95:1 vs 4.5:1).

The latest available READY Stage 6 branch deployment was also smoke-tested after the above:
- Deployment: dpl_8j5TAWVJ3M8BwmUAYcyCdD4ebBLy — READY.
- URL: https://gamezone-f3m4mmgr3-sayantan721139-3018.vercel.app
- Git source: Stage 6 branch at 5b1593bf6bd9e49f3642782c6755cfb18264bda6.
- HTTP 200; all five non-home views navigated; 48 catalogue categories; category modal opened with six reference profiles; eight PC Builder selectors; four Server/NAS selectors; five Digital Library categories; zero browser errors and zero failed requests.
- This smoke test did not re-run every 151 profile detail. The full 48/151 regression evidence remains the local Chromium suite documented above.

The GitHub branch has subsequently advanced through 1b81d20d4f99ae98a0b769704efc3326d6148471 with report, handover and tracker documentation commits only; application HTML/CSS/JavaScript and the automated test source were not changed after the completed test run. Vercel's deployment API rejected a new deployment request because the team's free-tier daily limit of 100 deployments had been reached, so no separate READY deployment exists for the final documentation-only head. The latest available branch deployment above is the one smoke-tested.

The Stage 6 branch adds test infrastructure/documentation only; the site runtime is unchanged from the verified Stage 5 application source.

## 6. Release findings and post-stage bug register

### GZ-QA-001 — Performance Lab helper-text contrast

- **State:** Generated Performance Lab result after opening the target-input disclosure.
- **Element:** `#perf-refresh-help`
- **Observed:** 9px normal text, foreground `#71819a`, white background `#ffffff`, contrast 3.95:1.
- **Expected:** 4.5:1 for normal text.
- **Detection:** axe-core 4.10.3, `color-contrast`, serious impact.
- **Decision:** Record and defer the visual fix to the post-stage bug sweep as requested. Do not silently waive this violation.
- **Release status:** Must be corrected and retested before the final pre-launch sign-off / Stage 7 release.

### GZ-QA-002 — Elgato Capture Cards embedded product image

The Stage 4 media register identifies an Elgato Game Capture 4K X manufacturer image embedded in `index.html`, with reuse terms not independently confirmed. Corsair's published terms of use say that content includes photographs/graphics and that reproduction, display or other exploitation requires prior written consent unless expressly permitted. This is a relevant rights signal for an Elgato-origin asset, but the repository does not contain asset-specific permission or a licence for this exact embedded file.

Official terms reviewed on 22 December 2026: https://www.corsair.com/us/en/s/terms-of-use

**Required:** Confirm the actual asset owner and obtain written permission or evidence of a suitable licence, or replace the image with a cleared asset during the post-stage media-rights cleanup.

### GZ-QA-003 — QNAP / Sahjanand NAS embedded product image

The Stage 4 media register identifies the embedded NAS image as QNAP / Sahjanand and records that reuse terms were not independently confirmed. Its recorded source URL points to Sahjanand, not a QNAP asset page; the repository does not establish who took or owns the photograph or what licence Sahjanand granted. QNAP's own website terms say that QNAP-origin images and other multimedia require a prior licence or written agreement for commercial republication. Those terms do **not** establish the rights in the Sahjanand-hosted image; the image's own origin and licence still need confirmation.

Official QNAP terms reviewed on 22 December 2026: https://www.qnap.com/en-in/legal/qnap-website-terms-of-use

**Required:** Confirm the photograph's actual copyright owner and obtain written reuse permission or evidence of a suitable licence, or replace it with an approved asset during the post-stage media-rights cleanup.

### GZ-QA-004 — Dell UPS embedded product image

The Stage 4 media register identifies a Dell UPS product image embedded in `index.html` and records reuse terms as unconfirmed. Dell India's site copyright terms say site images are copyrighted, that republication/display generally needs prior written permission, and that the general permission to display/copy is limited to personal, non-commercial use. The recorded image URL is a Dell Malaysia product page, so the India terms page is a rights signal rather than proof of the exact terms or licence for this individual file. No image-specific commercial reuse permission is in the repository.

Official Dell India copyright page reviewed on 22 December 2026: https://www.dell.com/en-in/legal/lp/site-terms-of-use-copyright

**Required:** Confirm the actual asset owner and obtain written permission or evidence of a suitable licence, or replace it with an approved asset during the post-stage media-rights cleanup.

### GZ-QA-005 — Brand icon usage record

The Stage 4 register lists Steam, Epic Games, PlayStation and Ubisoft icons from Simple Icons, plus Xbox and Nintendo SVGs from Wikimedia Commons. The Simple Icons project disclaimer says the repository is CC0 but explicitly warns that this does not mean every icon is CC0; the individual icon licence and brand guidance must be checked. Wikimedia Commons also notes that the copyright status of simple logos does not eliminate trademark considerations.

Official records reviewed on 22 December 2026: https://github.com/simple-icons/simple-icons/blob/develop/DISCLAIMER.md?plain=1 and https://commons.wikimedia.org/wiki/Commons:Licensing

**Required:** Keep brand marks clearly informational, do not imply endorsement or affiliation, and record/check each individual icon's current licence and applicable brand guidance before final launch sign-off.

### Adobe Stock candidates

The Stage 2 candidate register contains preview/review records, not licensing records. Its Adobe Stock candidates were not licensed or downloaded. They must remain unused in the website unless separately licensed and documented. The current release register does not establish any Adobe Stock candidate as an approved production asset.

## 7. Pre-launch release checklist

| Gate | Status | Evidence / action |
|---|---|---|
| Stage 5 application baseline verified | Complete | PR #7 head and Vercel preview SHA matched |
| Stage 6 QA branch separated | Complete | Dedicated branch based on Stage 5 head |
| Static JavaScript / local assets | Complete | 3/3 static checks passed |
| Full catalogue and profile journeys | Complete | 48 categories / 151 profiles inspected |
| Builder, Performance Lab and Digital Library journeys | Complete | Recorded in automated results |
| Responsive widths | Complete | Seven widths, no overflow |
| Runtime / image failures | Complete | Zero page/console/request errors; 86/86 local and 90/90 preview images |
| Accessibility release gate | **Blocked** | GZ-QA-001, serious contrast violation |
| Manufacturer image reuse rights | **Blocked** | GZ-QA-002, GZ-QA-003, GZ-QA-004 require permission or replacement |
| Third-party brand icon record | Review required | GZ-QA-005, verify individual licences / brand guidance |
| Production release approval | **Not granted** | No merge or deploy authorised |

## 8. Stage 6 conclusion

The Stage 6 QA and pre-launch work is completed and documented on its dedicated branch. The evidence is repeatable through `npm test`. It identified one serious accessibility contrast defect and three manufacturer-image permissions that the current media register does not substantiate, plus a per-icon brand-licence verification task.

These findings are not silently fixed or waived. General bug fixes remain deferred to the post-stage bug sweep, but GZ-QA-001 and the media-rights items are release gates. The site is therefore **not cleared for Stage 7 launch** yet.

Stage 7 remains the separately defined launch and post-launch stage. It must not begin with a production merge/deploy unless the user explicitly approves the release. Stage 5 PR #7 must also be reviewed and approved separately.
