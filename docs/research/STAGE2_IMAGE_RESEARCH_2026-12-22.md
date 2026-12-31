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


## 7. Additional category-specific free Stock search results

A second search pass used free-tier Adobe Stock Photo results and excluded all results flagged as AI-generated. These are additional browse-only candidates; they have not been visually approved, licensed or downloaded.

### Laptops and devices

| Asset ID | Exact title | Dimensions |
|---|---|---:|
| 541717145 | Workplace of photographer videographer with drone, camera, laptop, keyboard, computer, mouse. | 6769 × 4272 |
| 114235961 | Hipster office at home | 7360 × 4912 |
| 258908406 | gamer work space concept, top view a gaming gear, mouse, keyboard, joystick, headset, mobile joystick, in ear headphone and mouse pad on black table background. | 5184 × 3888 |
| 1884346084 | Modern office workspace featuring open laptop displaying architectural model, desktop monitor, clipboard, and potted plants arranged on large wooden desk in shared creative environment | 6720 × 4480 |

The search did not return enough exact laptop-model photography to replace manufacturer imagery. These are broad workspace candidates only.

### Monitors and displays

| Asset ID | Exact title | Dimensions |
|---|---|---:|
| 1193843562 | Modern digital workspace in the living room focused on tech and productivity, dual monitors displaying post production tools for video creation. | 7373 × 4147 |
| 460322257 | Computer workspace with black screen monitor and copy space for text or designs. | 5925 × 3925 |
| 350611515 | Green screen for cybersport game | 3793 × 2000 |
| 518741891 | Gaming computer on desk. | 8016 × 4016 |

### Cameras and creator equipment

| Asset ID | Exact title | Dimensions |
|---|---|---:|
| 412630646 | Close up of a professional digital camera and lens on the desktop of a photographer with a laptop. | 5472 × 3648 |
| 125139000 | Set of DSLR lenses on a white table in stuidio, against the background of the DSLR camera to light and softbox. | 5002 × 3335 |
| 138582603 | Closeup of professional  photography camera,modern laptop, home illustration & equipments on creative desk . | 5654 × 3769 |
| 79576459 | Collection of camera lens | 4808 × 3168 |

### Microphones and audio

| Asset ID | Exact title | Dimensions |
|---|---|---:|
| 216823414 | Microphone on stand. | 6016 × 4016 |
| 1012822754 | the image of a radio microphone in a modern studio | 7872 × 4416 |
| 127138880 | Recording Audio Equipment | 5000 × 3299 |
| 485995818 | Closeup of professional microphone swivel boom arm stand in empty vlog broadcasting studio used for recording social media content. | 5616 × 3744 |
| 366410594 | Microphone -  professional condenser microphone in a home studio for podcast, music production, voice over, recording | 6000 × 4000 |
| 360437949 | The digital studio for professional live broadcasting | 6720 × 4480 |

### NAS and networking

| Asset ID | Exact title | Dimensions |
|---|---|---:|
| 330178080 | optical cables connected to the switch in data center | 5644 × 3768 |
| 321015719 | Panel modern servers in the data center vertical | 6000 × 4000 |
| 302671368 | Close up view of internet equipment and cables in the server room | 5252 × 3506 |
| 313206784 | Closeup, a man’s hand open one of drives arrays of personal NAS storage server and pull out hard disks to change in order to keep security, availability and accessibility of business data. | 5955 × 3970 |
| 347885807 | Fiber-optic panel in the server rack. | 6000 × 4000 |
| 309874594 | Information technology,ethernet cable on network switches. | 5373 × 3298 |

### Storage and accessories

| Asset ID | Exact title | Dimensions |
|---|---|---:|
| 199768343 | Black external hard disk connecting to a laptop on a blue background. | 4912 × 2760 |
| 450719977 | An external SSD Drive and a computer on wooden background. | 6000 × 4000 |
| 285607704 | Portable hard drive isolated on white background. | 5898 × 3936 |
| 394092323 | Hard disk and laptop on a black table close-up. | 5472 × 3648 |
| 281887061 | Close up of SSD NVMe M.2 2280 Solid State Drive | 4977 × 3318 |
| 575140634 | SSD disk, solid state drive | 2940 × 2495 |

These results expand the research pool but do not close the image register. Asset 541717145 appears in two search grids; it must be deduplicated and cannot be assigned to unrelated categories merely because it contains several objects.


## 8. Digital Library image audit

The five Digital Library category images were separately probed. All five current Adobe short URLs returned HTTP 404:

| Digital category | Probe |
|---|---|
| Digital Games & Editions | HTTP 404 |
| Game Currency & Top-Ups | HTTP 404 |
| Passes & Subscriptions | HTTP 404 |
| Gift Cards & Wallets | HTTP 404 |
| GameZone Bundles | HTTP 404 |

The full 48-category media status register is in `docs/research/CATEGORY_MEDIA_AUDIT_2026-12-22.csv`. Across the 43 physical categories and five Digital Library categories, nine physical images are local, 39 mappings are external, 36 external URLs failed and three returned HTTP 200.

Digital imagery must remain clearly illustrative. Do not show generic game currency or gift-card art in a way that implies a particular game, platform, denomination, region or official partnership. Exact platform/game marks require appropriate source and usage-right checks.


## 9. Expanded free Stock candidate register — searches 1–20

Searches 1–20 were run against Adobe Stock with `entityScope=StockAsset`, `contentType=Photo`, and `pricing=free`. The candidates below are selected from returned results, with their exact returned asset IDs and titles. They are **browse-only** and have not been licensed, downloaded, visually inspected by the model, or integrated into GameZone.

| GameZone category / use | Adobe Stock asset ID | Exact returned title | Dimensions | AI flag |
|---|---:|---|---:|---|
| Gaming / Creator Laptops | 334183913 | laptop tilted in a dark environment | 6000 × 4000 | No |
| Gaming / Creator Laptops | 541717145 | Workplace of photographer videographer with drone, camera, laptop, keyboard, computer, mouse. | 6769 × 4272 | No |
| Gaming / Creator Laptops | 580774639 | Close up of laptop keyboard colorful neon illumination, backlit keyboard. | 5410 × 3405 | No |
| Smartphones / Tablets | 108905497 | Stack of electronic device on wooden table | 5760 × 3840 | No |
| Smartphones / Tablets | 177460499 | Concept of multi device technology mockup for responsive design presentation - digital tablet and smartphone in various orientation. | 6496 × 4252 | No |
| Smartphones / Tablets | 519319858 | Stylish black office desk workspace top view, with smartphone and tablet mockup | 6048 × 4024 | No |
| Consoles & Handhelds | 243445041 | Gaming console and controller | 5616 × 3744 | No |
| Consoles & Handhelds | 858799767 | ポータブルゲーム機 | 3936 × 2624 | No |
| Consoles & Handhelds | 243396964 | Gaming console and wireless controllers | 6016 × 4016 | No |
| Keyboards / Controllers | 258908406 | gamer work space concept, top view a gaming gear, mouse, keyboard, joystick, headset, mobile joystick, in ear headphone and mouse pad on black table background. | 5184 × 3888 | No |
| Keyboards / Controllers | 453800874 | Top down view of backlighted gaming accessories laying on dark desk. | 8525 × 5683 | No |
| Keyboards / Controllers | 471670299 | Light weight gaming mouse on gaming mat with led light, close-up | 6016 × 4016 | No |
| Mousepads | 311340599 | Close up of Computer RGB gaming mouse pad, Illuminated by colored LED | 6000 × 4000 | No |
| Mousepads | 164456952 | Blank mat and wireless mouse on textured background | 5698 × 3799 | No |
| Racing & Flight Controls | 682393991 | Online car drive simulation game with steering wheel controller | 5472 × 3648 | No |
| Racing & Flight Controls | 277079646 | Steering wheel for driving game simulator, E-sport technology game entertainment | 5760 × 3840 | No |
| Racing & Flight Controls | 215965702 | Racing simulator and monitor | 5700 × 3800 | No |
| Gaming Chairs / Headsets | 684700146 | Close up of wireless headset on gaming chair in cybersports club lit by neon lights, copy space | 6720 × 4480 | No |
| Gaming Chairs | 341792557 | Front view of sport racing design gaming orange and black chair with and without cushions | 8000 × 5663 | No |
| Gaming Headsets | 1370773742 | Isolated Gaming Headset | 5632 × 3072 | No |
| Speakers & Soundbars | 388353524 | Black wireless bluetooth sound bar speaker on isolated white background | 6000 × 3712 | No |
| Speakers & Soundbars | 326675171 | hifi speakers system close-up | 5418 × 3612 | No |
| Webcams | 455711789 | Close up camera webcam portable installed on the computer screen | 5624 × 3576 | No |
| Webcams / Streaming | 387983019 | Streaming setup with video mixer, camera and screen | 4592 × 2584 | No |
| Mirrorless Cameras | 557486397 | Professional mirrorless camera with premium lenses in dark background | 3596 × 5394 | No |
| Mirrorless Cameras | 935912759 | Professional Mirror Less Camera with FE 28-70mm Lens | 4779 × 3190 | No |
| Camera & Studio Accessories | 515801102 | Modern photographer's equipment on beige background, top view | 5520 × 2530 | No |
| Camera & Studio Accessories | 125139000 | Set of DSLR lenses on a white table in stuidio, against the background of the DSLR camera to light and softbox. | 5002 × 3335 | No |
| Action & Pocket Cameras | 532245870 | 360 degree action camera isolated | 7952 × 5304 | No |
| Action & Pocket Cameras | 303248887 | Black action camera on an isolated background | 4752 × 3168 | No |
| Stream Deck / Capture Cards | 478386843 | Podcasts and pc games transmission modern equipment | 5800 × 3590 | No |
| Stream Deck / Capture Cards | 387983019 | Streaming setup with video mixer, camera and screen | 4592 × 2584 | No |
| Microphones | 366410594 | Microphone -  professional condenser microphone in a home studio for podcast, music production, voice over, recording | 6000 × 4000 | No |
| Microphones | 1012822754 | the image of a radio microphone in a modern studio | 7872 × 4416 | No |
| Audio Interfaces / Studio | 127138880 | Recording Audio Equipment | 5000 × 3299 | No |
| Servers / Networking | 588640139 | Closeup server room data center for cloud computing | 6048 × 4024 | No |
| Servers / Networking | 521682196 | Panel of modern servers in the data center | 5776 × 3696 | No |
| Servers / Networking | 330178080 | optical cables connected to the switch in data center | 5644 × 3768 | No |
| NAS | 313206784 | Closeup, a man’s hand open one of drives arrays of personal NAS storage server and pull out hard disks to change in order to keep security, availability and accessibility of business data. | 5955 × 3970 | No |
| NAS | 1332060076 | close up of someone's hand inserting a hard disk into a Network Attached Storage | 6000 × 3368 | No |
| UPS / Power Backup | 504626017 | Uninterruptible power supply for data center, server room | 4576 × 4607 | No |
| UPS / Power Backup | 409605575 | Isolated UPS Power Supply | 8192 × 5464 | No |
| Docking Stations / Cables | 728887432 | usb-hub adapter cable for computer | 4208 × 2656 | No |
| Docking Stations / Cables | 280316781 | Notebook Docking Stations | 4500 × 3000 | No |
| Drawing Tablets | 204940197 | Designer hand with graphic tablet and keyboard | 5369 × 3579 | No |
| Memory Cards & Flash | 281274824 | A microsd memory card and sd adapters. | 5184 × 3456 | No |
| Memory Cards & Flash | 422465295 | black usb flashdrive isolated on white background | 3498 × 2349 | No |
| External & DAS Storage | 450719977 | An external SSD Drive and a computer on wooden background. | 6000 × 4000 | No |
| External & DAS Storage | 281887061 | Close up of SSD NVMe M.2 2280 Solid State Drive | 4977 × 3318 | No |
| Creator / Custom Desktops | 398615744 | gaming workstation battle station custom pc building rgb illuminated computer setup interior cyan magenta | 5168 × 3448 | No |
| Creator / Custom Desktops | 535332111 | Gaming PC with RGB white LED lights on a computer assembled with hardware components | 5949 × 3966 | No |
| Creator / Custom Desktops | 518741891 | Gaming computer on desk. | 8016 × 4016 | No |
| Gift Cards / Wallets (generic only) | 1163481393 | Clean Gift Card Mockup for showcasing your design to clients | 3000 × 2000 | No |

### Search results excluded from the candidate shortlist

- Asset **984375765**, `PNG laptop screen mockup, transparent design`, was flagged `isGenTech=true` and excluded.
- Asset **1747198663**, `High-quality black 1080p HD webcam isolated on transparent background`, was flagged `isGenTech=true` and excluded.
- Asset **1893037329**, `Vivid red rectangle shape featuring soft rounded corners and a full solid color, isolated on a transparent background`, was flagged `isGenTech=true` and excluded.
- Several search results are broad workspace images rather than category-specific product photography. They must not be used as product-specific images without a visual suitability review.
- The gift-card result is a blank mockup only. It is not evidence of a real issuer, game, platform, denomination or redeemable product. Do not use it to imply availability of gift cards or digital currency.
- Some candidate IDs appear in more than one grid. Deduplicate by asset ID before any licensing decision. Examples include **258908406**, **541717145**, **303248887**, **387983019**, **478386843**, **471670299**, **313206784**, **450719977**, and **518741891**.

### Coverage and limitations

This pass expands the browse-only pool across laptops, mobile devices, consoles, peripherals, racing/flight simulation, chairs/headsets, speakers, webcams, cameras, streaming, audio, servers, NAS, UPS, docking, drawing tablets, memory cards, storage and custom desktops.

The following categories still need more precise product-only searches or a decision to use a neutral category illustration rather than misleading photography: **capture cards, stream decks/control surfaces, audio interfaces, networking routers/switches, rack/KVM accessories, and digital games/passes/top-ups/bundles**. Generic lifestyle photos are not acceptable substitutes where they obscure the actual product category.

No stock asset is approved for production. A candidate becomes eligible for integration only after visual review, user approval, licensing/rights confirmation, and an agreed local-file naming/crop specification.


## 10. Targeted gap searches — searches 21–26

The remaining searches targeted categories that were underrepresented in the first pass. All results below were free-tier Stock Photo results and not flagged as AI-generated.

| Category | Asset ID | Exact returned title | Dimensions |
|---|---:|---|---:|
| Capture Cards / HDMI | 305704375 | The hand holding the HDMI splitter | 6000 × 4000 |
| Capture Cards / HDMI | 412833620 | technology, post production and vlog concept - close up of woman with sd memory card reader working in video editor program on laptop computer at home office | 5760 × 3840 |
| Stream Deck / Control Surfaces | 101475156 | Midi Pads of Modern Controller | 4000 × 2667 |
| Stream Deck / Control Surfaces | 462315202 | Close-up of the front panel of the digibeta recorder. | 3008 × 2000 |
| Audio Interfaces | 1006130549 | Sound control music mixer in record studio | 5547 × 2400 |
| Audio Interfaces | 208936512 | Audio studio sound mixer equalizer board sliders, faders and knobs | 5616 × 3744 |
| Audio Interfaces | 255734550 | Music recording studio, sound recording equipment. | 4200 × 2800 |
| Networking | 362945158 | network hub and patch panel, smart ethernet switch 24 ports | 6000 × 4000 |
| Networking | 504832374 | Small router and switch. | 6024 × 4024 |
| Networking | 318340132 | Wireless modem router network hub with cat cable. | 5472 × 3648 |
| Networking | 409970833 | Router Wi-Fi close up. | 4507 × 1947 |
| Networking | 104586584 | Network switch and ethernet cables | 4541 × 3027 |
| Rack & KVM Accessories | 1302307085 | An Ethernet data switch connected to patch panels using patchcords. | 5472 × 3648 |
| Rack & KVM Accessories | 357700583 | Fiber optic cables and connectors in a data center network patch panel | 6048 × 4024 |
| Rack & KVM Accessories | 497940845 | Connect data switches to patch panels using UTP patch cords. | 4492 × 3373 |
| Digital / Gift Card illustration only | 1163481393 | Clean Gift Card Mockup for showcasing your design to clients | 3000 × 2000 |

### Gap-search caveats

- **Capture Cards:** the HDMI splitter and memory-card-reader results are adjacent equipment, not verified capture cards. They are not product-accurate enough for a capture-card category without a visual/product review.
- **Stream Deck / Control Surfaces:** the MIDI controller result may be relevant to control surfaces, but it is not a stream deck. It is the strongest category-adjacent result in this search.
- **Audio Interfaces:** mixer/control-surface photographs are not necessarily USB audio interfaces. Product-specific photography is still required.
- **Networking:** the router/switch results are materially closer to the category and are shortlist candidates.
- **Rack & KVM:** patch panels and data-centre cabling are infrastructure context, not a KVM switch. Do not label them as KVM hardware.
- **Digital categories:** no suitable game, subscription, wallet or top-up asset was found. The blank gift-card mockup is only a generic mockup and must not be used as proof of a redeemable offer or partner relationship.
- Asset **994342290**, `Blank White Credit Card Floating`, was flagged `isGenTech=true` and excluded.

### Updated stage-two conclusion

The candidate pool now covers most physical category families, but the quality of fit varies. A broad scene can be useful for a parent department landing page; it is not automatically acceptable for a child category that names a specific device. The next step is to visually inspect candidate thumbnails, reject weak category matches, and only then create a production-ready local image pack. No asset has been licensed or added to the repository.


## 11. Preview-level visual review — 22 December 2026

A subset of 22 candidate previews was opened and inspected at reduced preview size. This is an internal visual suitability review, not a user approval or a full-resolution art-direction review. No asset was licensed.

### Stronger candidates retained for further review

| Asset ID | Category | Visual assessment |
|---|---|---|
| 341792557 | Gaming Chairs | Two clear product views, front and rear; clean silhouette and no person. |
| 243396964 | Controllers | Two controllers are clearly visible; suitable for Controllers, not the console category. |
| 388353524 | Speakers & Soundbars | Clear isolated soundbar; white background must be consistent with the category's art direction. |
| 455711789 | Webcams | Webcam is clearly visible mounted on a monitor. |
| 935912759 | Mirrorless Cameras | Camera body and lens are clear on a neutral background. |
| 366410594 | Microphones | Microphone and shock mount are visible in a recording environment. |
| 409605575 | UPS & Power Backup | Isolated UPS tower is clearly visible. |
| 682393991 | Racing & Flight Controls | Racing wheel is clearly visible in a simulator context. |
| 1370773742 | Gaming Headsets | Isolated headset with boom microphone; clear category fit. |
| 521682196 | Servers | Clear front view of server units in a rack. |
| 204940197 | Drawing Tablets | Drawing tablet and stylus are clearly visible in use; a hand is present, no face. |

### Conditional candidates

| Asset ID | Category | Limitation |
|---|---|---|
| 329353766 | Tablets | Clean isolated lineup, but multiple devices look older; assess whether a generic tablet family is acceptable. |
| 398615744 | Creator / Custom PCs | Strong PC interior detail, better for build inspiration than a desktop product-category hero. |
| 1332060076 | NAS | Shows a drive being inserted into a NAS bay, but not the full enclosure cleanly. |
| 277103338 | Keyboards | Attractive illuminated close-up, but does not show a complete keyboard. |
| 1006130549 | Audio Interfaces | Mixer controls are visible, but the image does not establish a compact USB audio interface. |

### Rejected for their proposed category

| Asset ID | Proposed category | Reason |
|---|---|---|
| 334183913 | Gaming / Creator Laptops | Laptop is very small and lost in a nearly black frame. |
| 243445041 | Consoles & Handhelds | Preview is a close-up controller, not a console. |
| 362945158 | Networking | Shallow-focus port panel; insufficiently clear as a network switch product image. |
| 541717145 | Gaming / Creator Laptops | Mixed creator desk with camera and laptop; not laptop-specific. |
| 311340599 | Mousepads | Only the illuminated edge is prominent; the product surface and shape are not shown. |
| 101475156 | Stream Deck / Control Surfaces | Macro view of control pads without a clear full device. |

### Visual-review decision

The candidate register now records visual review status and notes for these 22 assets. The remaining candidates are marked not visually reviewed. This narrows the pool, but it does not close image selection: categories such as capture cards, audio interfaces, stream decks, KVM, and digital products still need exact category-specific imagery. The current preview review also does not verify copyright licence terms, full-resolution quality, crop performance on the website, or suitability for commercial use.


## 12. Preview-level visual review — second batch

A further ten previews were inspected. The candidate register now contains 32 visually reviewed Stock candidates.

| Asset ID | Category | Visual assessment |
|---|---|---|
| 519319858 | Smartphones / Tablets | Clear top-down phone and tablet devices on a dark desk; useful for a multi-device category treatment. |
| 858799767 | Consoles & Handhelds | Handheld console and detachable controllers are clearly visible; strong category fit. |
| 1193843562 | Monitors & Displays | Two monitors in a creator editing workspace; useful category context, not a specific monitor model. |
| 471670299 | Mice | Gaming mouse is clear on an illuminated mat; stronger fit for Mice than Mousepads. |
| 277079646 | Racing & Flight Controls | Racing wheel clearly visible in a simulator environment; suitable alternative to asset 682393991. |
| 557486397 | Mirrorless Cameras | Mirrorless camera body and lenses visible against a dark background. |
| 532245870 | Action & Pocket Cameras | Compact 360-degree action camera isolated and clearly visible. |
| 515801102 | Camera & Studio Accessories | Top-down camera and accessory flatlay; coherent category-relevant image with no face. |

Two previews were rejected for their proposed category:
- **108905497 — Stack of electronic device on wooden table:** the preview shows a stack of tablets, not smartphones.
- **177460499 — Concept of multi device technology mockup for responsive design presentation - digital tablet and smartphone in various orientation.:** retained only as conditional because it is a blank-screen mockup, not a product photograph.

The register records each result and the exact reason. This is still not licensing approval.


## 13. Preview-level visual review — final Stock candidate batch

The final nine candidate previews were inspected. All 41 Stock candidate records in the structured register have now received a preview-level visual decision. The nine existing local PC component files remain a separate group: their WebP signatures are verified, but their visual appearance has not been inspected in this pass.

| Asset ID | Category | Visual assessment |
|---|---|---|
| 281274824 | Memory Cards & Flash | Several SD/microSD cards and adapters are clearly visible; strong category fit. |
| 125139000 | Studio Accessories | Camera and multiple lenses are clearly visible in a studio equipment arrangement. |
| 450719977 | External & DAS Storage | External SSD connected to a laptop; clear and relevant. |
| 728887432 | Cables & Adapters | Standalone USB-C hub with ports visible; strong fit for hubs/adapters. |

Conditional:
- **305704375 — Capture Cards:** a compact HDMI device is clearly visible, but the preview does not establish whether it is a capture card or a splitter.
- **1302307085 — Rack & KVM Accessories:** rack patch panel and dense cabling are visible; this is infrastructure context, not a KVM switch.
- **535332111 — Custom & Prebuilt PCs:** illuminated PC interior is clear, but the full case/system silhouette is not shown.

Rejected:
- **280316781 — Docking Stations:** shows a laptop port/connector edge rather than a standalone docking station.
- **1163481393 — Gift Cards & Wallets:** blank generic gift-card mockup; does not show a real issuer, wallet or digital product.

### Current candidate register totals

| Register status | Records |
|---|---:|
| Visually reviewed Stock candidates — shortlist | 23 |
| Visually reviewed Stock candidates — conditional | 9 |
| Visually reviewed Stock candidates — rejected | 9 |
| Existing local PC assets — file signature verified, visual review pending | 9 |
| Digital categories with no category-accurate Stock candidate | 4 |
| **Total register records** | **54** |
| **Unique GameZone categories** | **48** |

The four unresolved digital categories are Digital Games & Editions, Game Currency & Top-Ups, Passes & Subscriptions, and GameZone Bundles. Gift Cards & Wallets has one generic mockup candidate, but it is rejected as an actual product-category image.

The candidate research is now complete at the search-and-preview level. It is not a final production image pack: rights, licensing, full-resolution quality, crop performance and user approval are still required before any candidate can be integrated.
