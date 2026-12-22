# GameZone — Stage 2: Image Reliability Research

**Research date:** 22 December 2026  
**Scope:** GameZone category imagery only  
**Working branch:** `codex/gamezone-stage1-audit-2026-12-22`  
**Status:** Research shortlist prepared; no asset licensed or added to production

## 1. Why this workstream is first

The Stage 1 probe found that 31 of 34 external category-image URLs failed (19 HTTP 404 and 12 HTTP 403). Only three external category images returned HTTP 200. The nine local PC component WebP assets are structurally valid. This is the highest-impact visible defect and should be resolved before lower-priority decorative work.

## 2. Asset-selection rules

- Prefer exact manufacturer/model photography for product detail pages.
- For broad category cards, use relevant real photography that accurately represents the category.
- Avoid AI-generated imagery, vectors, illustrations, fake product packshots, unrelated stock photography and repeated images across unrelated categories.
- Prefer local, optimised assets in the repository after rights and visual review.
- Record exact asset ID, title, source, creator, licence/usage terms, acquisition date, original dimensions, local filename, crop and mapped category.
- Do not treat a source URL as proof of usage rights.
- Adobe Stock candidates below are marked as free-tier Stock search results and `isGenTech=false`; they have not been licensed or downloaded. No asset may be added to the website until its exact use rights are confirmed. Paid/core candidates and AI-generated results are excluded from this shortlist.

## 3. Adobe Stock real-photo shortlist

The following candidates were returned by Adobe Stock searches. Titles and IDs are copied from the search results; suitability still requires visual review.

### PC hardware / components

| Asset ID | Exact title | Dimensions | Stock tier | Notes |
|---|---|---:|---|---|
| 535332111 | Gaming PC with RGB white LED lights on a computer assembled with hardware components | 5949 × 3966 | Free | Broad gaming-PC category image |
| 169201484 | top view of computer parts with harddisk, ram, CPU, graphics card, SSD(solid state drive), motherboard, tools and PSU (Power Supply) on black steel background. | 5184 × 3755 | Free | Broad components category image |
| 376830119 | all about something inside my computer | 3384 × 2250 | Free | Internal PC category candidate; title is vague, inspect carefully |
| 324503554 | Close-up video card with backlight inside a computer on a black background. | 9098 × 3446 | Free | Graphics-card category candidate |

### Gaming peripherals

| Asset ID | Exact title | Dimensions | Stock tier | Notes |
|---|---|---:|---|---|
| 400143592 | Top view of gamer workspace and gear like mouse, keyboard, joystick, headset, VR | 5700 × 3800 | Free | Broad peripherals category image |
| 453800874 | Top down view of backlighted gaming accessories laying on dark desk. | 8525 × 5683 | Free | Broad accessories candidate |
| 461271432 | Accessory gaming keyboard joystick mouse headphone with blank space. | 5472 × 3648 | Free | Broad peripherals candidate |
| 377682056 | gamer work space concept, top view a gaming gear, mouse, keyboard, joystick and headset. | 5184 × 3888 | Free | Broad gaming-gear candidate |

### Creator and streaming

| Asset ID | Exact title | Dimensions | Stock tier | Notes |
|---|---|---:|---|---|
| 389349090 | Professional podcast and vlogging setup in studio with yellow background. | 5616 × 3744 | Free | Podcast/creator category candidate |
| 541717145 | Workplace of photographer videographer with drone, camera, laptop, keyboard, computer, mouse. | 6769 × 4272 | Free | Camera/creator equipment candidate |
| 486927631 | Cinematography equipment filmmaker set and cameraman working in the studio or Content creator | 7952 × 5304 | Free | Creator/production candidate |
| 636957504 | Home studio prepared to record a podcast video blog | 5472 × 3648 | Free | Streaming/podcast candidate |

### Servers, NAS and networking

| Asset ID | Exact title | Dimensions | Stock tier | Notes |
|---|---|---:|---|---|
| 588640139 | Closeup server room data center for cloud computing | 6048 × 4024 | Free | Server infrastructure category candidate |
| 315009429 | Cages for storage, storage and data processing | 3500 × 2336 | Free | Data/storage infrastructure candidate |
| 1194956116 | High-tech server room filled with servers, emphasising modern design and digital security measures, banner | 8256 × 2562 | Free | Wide server infrastructure candidate |
| 521682196 | Panel of modern servers in the data center | 5776 × 3696 | Free | Server category candidate |

## 4. Research interpretation

The shortlist gives a first set of real-photo candidates for four visual clusters. It is not a completed 43-category image register. Several categories need dedicated images (for example, laptops, smartphones, tablets, consoles, monitors, keyboards, mice, chairs, webcams, cameras, microphones, capture cards, NAS enclosures, networking, UPS, storage, cables and creator desktops). A generic cluster image should not be used as a substitute for exact product photography.

The Adobe Stock search also returned some AI-generated and paid/core results; these were intentionally excluded. The shortlisted results have not been visually inspected in this environment, licensed, downloaded, cropped or placed in the website.

## 5. Next research tasks

1. Build a row for every one of the 43 physical category entries and five Digital Library categories.
2. Mark each current image mapping as failed, working, local, missing or rights-unverified.
3. Search for category-specific real photos, prioritising exact manufacturer imagery for product models and free/cleared stock for broad category cards.
4. Review the candidate thumbnails and reject duplicates, AI-generated results, wrong subjects and weak compositions.
5. Confirm usage rights before download or integration. Adobe Stock licensing requires explicit user approval of the exact asset ID and any quote.
6. Download approved assets, create local optimised renditions and record provenance/licence details.
7. Run HTTP, file-signature, image-dimension, crop and visual QA checks on the local assets.

## 6. Explicit non-actions

- No Adobe Stock asset has been licensed.
- No stock thumbnail has been copied into the repository.
- No existing image has been silently replaced.
- No production website or Vercel alias has been modified.
