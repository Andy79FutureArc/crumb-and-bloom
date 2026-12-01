# Crumb & Bloom — Stage 2 Asset Inventory (`ASSET_INVENTORY.md`)

**Updated:** Stage 2 (`PLAN.md` & `PRD.md` Section 7)  
**Rule:** All illustrative prototype assets below are approved for **Release A visual development only**. Replace with verified bakery product & storefront photography before **Stage 7 / Release B commercial launch**.

---

## 1. Reference Mockups (Design Only — Never Shipped as Functional UI)

| File | Section | Dimensions / Role | Status |
| :--- | :--- | :--- | :--- |
| `design/references/01-hero.jpg` | S01 Hero | Master visual reference | Saved & Active Reference |
| `design/references/02-kitchen.jpg` | S02 Kitchen | Asymmetric parallax reference | Saved & Active Reference |
| `design/references/03-bestsellers.jpg` | S03 Bestsellers | Coverflow carousel reference | Saved & Active Reference |
| `design/references/04-journey.jpg` | S04 Journey | Horizontal storytelling reference | Saved & Active Reference |
| `design/references/05-custom.jpg` | S05 Custom Orders | Liquid glass & tilt reference | Saved & Active Reference |
| `design/references/06-seasonal.jpg` | S06 Seasonal | Bento grid reference | Saved & Active Reference |
| `design/references/07-visit.jpg` | S07 Visit | Arched storefront reference | Saved & Active Reference |
| `design/references/08-footer.jpg` | S08 Footer | Kinetic typography reference | Saved & Active Reference |

---

## 2. Hero Video Frame Sequences & QA Audit

| Asset Path | Count / Format | Resolution | Total Size | Source & Status |
| :--- | :--- | :--- | :--- | :--- |
| `public/frames/desktop/` | 343 WebP (`frame-0001`–`frame-0343`) | `1920x1080` (`24 fps`, `14.29s`) | `36,921,088` B (~35.21 MiB) | Existing `final-animation.mp4` extract (preserved; source MP4 not in repo) |
| `public/frames/mobile/` | 343 WebP (`frame-0001`–`frame-0343`) | `1280x720` (`24 fps`, `14.29s`) | `14,732,528` B (~14.05 MiB) | Existing `final-animation.mp4` extract (preserved; 16:9 landscape, not portrait-cropped) |
| `public/images/hero/poster.webp` | 1 WebP | `1920x1080` | `~116` KB | Copied from `desktop/frame-0001.webp` for instant LCP |
| `public/images/hero/poster-mobile.webp` | 1 WebP | `1280x720` | `~45` KB | Copied from `mobile/frame-0001.webp` for instant mobile LCP |

### Hero Asset QA Gate Findings (Verified via `ffprobe` + Frame Inspection)
1. **Manifest Integrity:** `0` missing frames across both sequences; disk byte totals match `manifest.json` 100%.
2. **Observed Visual Continuity Issues (`public/frames/desktop/`):**
   - `"Veo"` watermark appears in the bottom-right corner across inspected frames (`0001`, `0051`, `0103`, `0172`, `0206`, `0250`, `0295`, `0343`).
   - Mid-sequence motion is non-monotonic relative to `PRD.md` 6.2 storyboard (`0051` dry descent -> `0103` glass entry -> `0172` cookie rises with drips -> `0206` plunges deep -> `0250` full crown splash -> `0295` & `0343` partially submerged at rim rather than levitated `K07` pose).
   - Mobile sequence uses `1280x720` (16:9) and ~14.05 MiB total; Stage 3 must apply windowed progressive loading, concurrency caps, and mobile focal framing (`object-cover` subject positioning) unless replaced with a smaller portrait-cropped master.
3. **Action Required:** User sign-off needed either to accept current `public/frames/` for **Release A prototype** OR to supply clean `assets-source/` keyframes/master video for re-extraction before commercial launch.

---

## 3. Brand & Section Runtime Assets (`public/`)

| Asset Path | Section | Dimensions | Size | Type / Verification Status |
| :--- | :--- | :--- | :--- | :--- |
| `public/brand/logo.svg` | Global / Footer | Vector SVG (`260x56` viewBox) | `<1` KB | Working vector logo (`[TBD]` final legal/trademark SVG) |
| `public/images/kitchen/cookies.webp` | S02 Kitchen | `900x900` WebP | `80.6` KB | Illustrative prototype (Confirmed category: Cookies) |
| `public/images/kitchen/brownies.webp` | S02 Kitchen | `900x900` WebP | `63.6` KB | Illustrative prototype (Confirmed category: Brownies) |
| `public/images/kitchen/bread.webp` | S02 Kitchen | `900x900` WebP | `73.4` KB | Illustrative prototype (Confirmed category: Bread) |
| `public/images/bestsellers/chocolate-chip-cookie.webp` | S03 Bestsellers | `900x900` WebP | `80.6` KB | Illustrative prototype (Confirmed category) |
| `public/images/bestsellers/fudge-brownie.webp` | S03 Bestsellers | `900x900` WebP | `63.6` KB | Illustrative prototype (Confirmed category) |
| `public/images/bestsellers/artisan-bread.webp` | S03 Bestsellers | `900x900` WebP | `73.4` KB | Illustrative prototype (Confirmed category) |
| `public/images/baking-journey/01-ingredients.webp` | S04 Journey | `1200x900` WebP | `85.4` KB | Illustrative prototype — replace with authentic kitchen photo |
| `public/images/baking-journey/02-kneading.webp` | S04 Journey | `1200x900` WebP | `113.2` KB | Illustrative prototype — replace with authentic kitchen photo |
| `public/images/baking-journey/03-baking.webp` | S04 Journey | `1200x900` WebP | `156.3` KB | Illustrative prototype — replace with authentic kitchen photo |
| `public/images/baking-journey/04-freshly-baked.webp` | S04 Journey | `1200x900` WebP | `119.1` KB | Illustrative prototype — replace with authentic kitchen photo |
| `public/images/custom-orders/celebration-cake.webp` | S05 Custom | `900x1200` WebP | `81.4` KB | Illustrative prototype — actual cake portfolio required before launch |
| `public/images/seasonal/strawberry-cream-cake.webp` | S06 Seasonal | `900x1200` WebP | `72.0` KB | Illustrative prototype (Bento featured tile) |
| `public/images/seasonal/chocolate-delights.webp` | S06 Seasonal | `1280x720` WebP | `120.6` KB | Illustrative prototype (Bento wide tile) |
| `public/images/seasonal/pistachio-croissant.webp` | S06 Seasonal | `900x900` WebP | `100.9` KB | Illustrative prototype (Bento square tile 1) |
| `public/images/seasonal/blueberry-cheesecake.webp` | S06 Seasonal | `900x900` WebP | `55.8` KB | Illustrative prototype (Bento square tile 2) |
| `public/images/visit/storefront-concept.webp` | S07 Visit | `1200x900` WebP | `79.2` KB | **Illustrative concept only** — real bakery storefront photo mandatory for Release B (`PRD.md` 5 S07) |

---

## 4. Missing / Quota-Blocked / Pending Assets

- **`assets-source/` (`K01`–`K07`, clips `01`–`06`, `final-animation.mp4`):** Not present in workspace; needed if re-exporting watermark-free hero frames.
- **Unconfirmed Category Side Assets (`S02` Cakes/Pastries & `S03` Croissant/Chocolate Cake Slice):** Image generation hit HTTP 429 (`RESOURCE_EXHAUSTED`) during Stage 2 for the two unconfirmed extra product cards (`Croissant` and `Chocolate Cake Slice`). Note these categories are unconfirmed per `PRD.md` 1.3; Stage 4 can reuse `pistachio-croissant.webp` / `strawberry-cream-cake.webp` or show only confirmed categories if preferred.
- **Independent Parallax Alpha Cutouts (`S02` floating crumbs/wheat/ribbons, `S05` floral/gift cutouts, `S08` optional footer props):** Not yet supplied as alpha-transparent PNG/WebP layers; Stage 4/5 can use CSS glass/floating decorative layers or add alpha cutouts once supplied.
- **Licensed `Recoleta` Font Files:** Not supplied; `Fraunces` remains the `[TBD]` display serif fallback.
- **Real Bakery Photography (`S02`–`S07`):** Mandatory before Stage 7 / Release B commercial launch.
