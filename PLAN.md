# Crumb & Bloom — Structured Development Plan (`PLAN.md`)

**Project:** `bakery_cinematic` — Crumb & Bloom Bakery  
**Primary References:** `PRD.md` (Version 1.0) and existing repository inspection  
**Reference Status Notice:** `DESIGN.md` was requested as a primary reference but **does not exist** in the project root (`/Users/andy/AppsWithAndy/WebApp/bakery_cinematic`). All visual design, palette, typography, layout, and motion specifications in this plan are therefore derived strictly from `PRD.md` (Sections 3, 5, 6, 7) and await confirmation or delivery of `DESIGN.md` where tokens/variants remain `[TBD]`.

---

## 1. Current Repository Baseline & Findings

### 1.1 Inspected Project Structure
- **Framework & Tooling:** Next.js `16.4.6` (App Router, Turbopack), React `19.3.0`, TypeScript `^5`, Tailwind CSS `4.3.3` (`@tailwindcss/turbopack: 4.3.3`), ESLint `^9` (`eslint-config-next: 16.4.6`).
- **Active Routes:** `app/layout.tsx` (default `Geist` / `Geist_Mono` fonts, `Create Next App` metadata), `app/page.tsx` (default starter page), `app/globals.css` (`@import "tailwindcss";`), `app/favicon.ico`. No commerce, storefront sections, API routes, or admin routes exist yet.
- **Configuration (`next.config.ts`):** `experimental.agentFeedback: true`, `cacheComponents: true`, `partialPrefetching: true`, and custom Turbopack CSS loader rule (`@tailwindcss/turbopack`).
- **Installed Runtime Dependencies (`package.json`):**
  - Approved per `PRD.md` 8.1: `gsap` (`^3.15.1`, includes `ScrollTrigger`, `Draggable`, `Flip`, `SplitText`, `Observer` in `node_modules/gsap/dist/`), `@gsap/react` (`^2.1.2`), `lenis` (`^1.3.29`), `lucide-react` (`^1.84.0`).
  - Unapproved / conflicting per `PRD.md` 8.1: `three` (`^0.187.0`), `@types/three` (`^0.187.0`), `@react-three/fiber` (`^9.8.2`), `@react-three/drei` (`^10.7.9`).
  - Not yet installed (needed in later stages): Supabase client/SSR SDKs, Razorpay SDK, Resend SDK, Playwright.
- **Available Assets (`public/`):**
  - Default starter SVGs (`file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`).
  - `public/frames/desktop/`: `343` WebP frames (`frame-0001.webp`–`frame-0343.webp`), `1920x1080`, `24.0` fps, `14.291667` s, `totalBytes: 36921088` (~35.2 MiB), `manifest.json` (`source: "final-animation.mp4"`).
  - `public/frames/mobile/`: `343` WebP frames (`frame-0001.webp`–`frame-0343.webp`), `1280x720`, `24.0` fps, `14.291667` s, `totalBytes: 14732528` (~14.0 MiB), `manifest.json`.

### 1.2 Conflicting Requirements, Missing Assets & Technical Risks

#### Conflicting Requirements
1. **Missing `DESIGN.md`:** Referenced as a primary specification alongside `PRD.md`, but absent from the repository. Exact spacing scales, border radii, glass blur/opacity values, breakpoint thresholds, and final variant selections remain `[TBD]`.
2. **Unused 3D Packages vs. `PRD.md` 8.1:** `package.json` includes `three`, `@react-three/fiber`, `@react-three/drei`, and `@types/three`, whereas `PRD.md` 8.1 explicitly states no Three.js or React Three Fiber is necessary. Decision needed in Stage 1 to remove or retain.
3. **Existing Hero Frame Sequence vs. `PRD.md` 6.2 & 7.2:**
   - Inspected frames (`frame-0001.webp`, `frame-0172.webp`, `frame-0250.webp`, `frame-0343.webp`) contain a `"Veo"` watermark in the bottom-right corner.
   - `frame-0172.webp` shows milk drips while the cookie is still above the glass (matching the unresolved `K02` premature-drips concern in `PRD.md` 6.2).
   - `frame-0343.webp` ends with the cookie partially submerged in the milk glass rather than levitated above the glass with a frozen crown splash (`K07` target in `PRD.md` 6.2).
   - `public/frames/mobile/` is `1280x720` (16:9 landscape), not a portrait/vertical mobile crop (`PRD.md` 5 S01 & 7.2), and ~14.0 MiB across 343 frames risks constrained-network/mobile-memory pressure.
4. **S06 Background Balance & S07 Layout Variant (`PRD.md` 3.3 & 5):** S06 favors a lighter Vanilla Cream (`#FFF5E8`) variation vs. warm/dark mockup tones (`[TBD]`); S07 has two unresolved variants (image left vs. image right, `[TBD]`).
5. **S08 Footer Newsletter (`PRD.md` 3.3 & 4.3):** Mockup M08 shows a newsletter CTA, but `PRD.md` explicitly excludes newsletter collection unless approved later.
6. **Unverified Mockup Copy (`PRD.md` 1.1–1.4, 3.3, 12):** Prices (`₹149`), location (`Sector 14 Delhi`), hours (`8 AM–9 PM`), phone numbers, coffee/café claims, workshops, and testimonials are illustrative only and must remain `[PLACEHOLDER]` or hidden until verified.

#### Missing Assets
- `DESIGN.md` and `design/references/` (`M01`–`M08` reference mockups).
- `assets-source/keyframes/` (`K01.png`–`K07.png`), `assets-source/clips/` (`01`–`06`), and `final-animation.mp4`.
- `public/images/hero/poster.webp` (dedicated hero poster; only `frame-0001.webp` exists currently).
- `public/images/kitchen/` (clean background + transparent cookie, bread, brownie, crumbs, wheat/flour, glass ribbons).
- `public/images/bestsellers/` (consistent product photos/cutouts).
- `public/images/baking-journey/` (4 separate scenes: ingredients, kneading/prep, baking, freshly baked).
- `public/images/custom-orders/` (clean background, celebration cake centerpiece, gift/decorative cutouts).
- `public/images/seasonal/` (4 bento assets: 4:5 or square featured, 16:9 wide, two square).
- `public/images/visit/` (authentic storefront/interior photography).
- `public/brand/` and `public/images/footer/` (final SVG logo/diamond motif, optional decorative props).
- Licensed `Recoleta` font files (or approved Google/open-source serif alternative) and `Manrope` font setup.

#### Technical Risks
1. **Next.js 16 `cacheComponents: true` & `partialPrefetching: true` (`next.config.ts`):** Under Next.js 16 Cache Components (verified in `node_modules/next/dist/docs/`), reading `cookies()`, session auth, live stock/slot capacity, or uncached database data in Server Components requires explicit `<Suspense>` boundaries or `"use cache"` directives; otherwise builds or runtime renders fail.
2. **Hero Canvas Memory & Bandwidth:** 343 desktop frames (~35.2 MiB) and 343 mobile frames (~14.0 MiB) will crash low-memory mobile browsers if preloaded into `ImageBitmap`/decoded `<img>` objects all at once. Requires windowed progressive loading, concurrency limits, and memory eviction.
3. **16:9 Video Framing on Narrow Mobile Viewports (`390px`):** Cropping `1280x720` frames via `object-fit: cover` equivalent in canvas can cut off the cookie/glass or collide with left/bottom-aligned text overlays unless tested and adjusted via focal framing or dedicated mobile crops.
4. **Lenis + ScrollTrigger Pinning Conflicts:** Combining `Lenis` smooth scroll with multiple pinned sections (`S01` ~400vh and `S04` horizontal track) can cause scroll jumps, iOS viewport resize jitter (`100vh` vs. `svh`/`dvh`), or trapped focus if not unified on one GSAP ticker and cleaned up properly on route changes.
5. **Perishable Commerce Integrity:** Concurrent checkouts can oversell daily/slot capacity unless database transactions/atomic capacity reservations, server-side price/coupon checks, and idempotent Razorpay webhook verification are enforced.
6. **Security & Privacy:** Predictable guest order lookup URLs, client-trusted totals, or unprotected `/admin/*` mutations would leak PII or allow forged payments.

---

## 2. Release Boundaries

- **Release A — Visual Prototype (Stages 1–6):** Complete design system, asset pipeline, and all 8 cinematic homepage sections (`S01`–`S08`) using clearly marked `[PLACEHOLDER]` business copy where data is `[TBD]`. Not a commercial release; no live checkout or fake commerce data exposed as real.
- **Release B — Commercial Release (Stages 7–11):** Backend database, authentication, real verified catalogue, guest/customer checkout, pickup/local delivery/pre-order slots, Razorpay + offline payments, admin dashboard, custom order quotation/advance workflow, full QA, and production deployment.
- **Deferred Scope (`PRD.md` Section 13):** Advanced CRM/campaigns, WhatsApp API automation, wishlist/loyalty/subscriptions, live GPS delivery tracking, multi-branch/ERP, newsletter (unless approved), WebGL/3D scenes.

---

## 3. Numbered Development Stages

> **Workflow Rule:** Build one stage at a time, validate in build + browser, update `PROGRESS.md`, and wait for user approval before starting the next stage.

---

### Stage 1: Project Foundation, Baseline Audit & Design System *(PRD Stages 0–1)*
- **Objective:** Establish the verified build/lint baseline, clean project configuration, central design tokens, typography system, responsive application shell, persistent liquid-glass navigation header, and reusable UI/motion primitives without breaking existing assets.
- **Features & Website Sections to Implement:**
  - Verify existing `npm run build` and `npm run lint` baseline; audit `next.config.ts` (`cacheComponents: true`, `partialPrefetching: true`) for compatibility with dynamic/client components.
  - Central brand/site constants with `[PLACEHOLDER]` markers for unverified details (`PRD.md` 1.1, 12).
  - Design tokens in `app/globals.css` (`#B96550` Warm Terracotta, `#E8B6AD` Soft Blush, `#FFF5E8` Vanilla Cream, `#43271E` Chocolate Brown, `#D5A15D` Golden Crust, `#FFFDF9` Warm White; typography, spacing, radii, glass surface utilities, `prefers-reduced-motion` rules).
  - Typography setup (`Manrope` via `next/font/google`, plus licensed `Recoleta` or approved `[TBD]` serif fallback configured cleanly via CSS variables).
  - Single persistent floating liquid-glass `Navbar` (desktop links: Home, Shop, Custom Orders, Our Story, Visit Us, search trigger, account link placeholder if enabled, cart icon + count badge; mobile compact bar + accessible slide-over/drawer menu with focus trap and Escape close).
  - Global `Lenis` + `GSAP` / `ScrollTrigger` provider synced on a single animation clock, honoring `prefers-reduced-motion`, plus clean teardown on navigation.
  - Reusable UI primitives (`GlassCard`, CTA buttons, `SectionContainer`, placeholder route stubs clearly marked prototype/coming soon so there are no broken header links during Release A).
- **Files & Components to Create or Modify:**
  - Modify: `app/layout.tsx`, `app/globals.css`, `next.config.ts` (if needed after Next 16 Cache Components audit), `package.json` (only if user approves removing unused `three`/`@react-three/*` packages).
  - Create: `lib/constants/brand.ts`, `lib/constants/navigation.ts`, `components/providers/SmoothScrollProvider.tsx`, `components/layout/Navbar.tsx`, `components/layout/MobileMenu.tsx`, `components/ui/GlassCard.tsx`, `components/ui/Button.tsx`, `components/ui/BrandMark.tsx`, `app/page.tsx` (foundation shell with section placeholders `S01`–`S08`), and clearly labeled prototype stub routes (`/shop`, `/custom-orders`, `/our-story`, `/visit`, `/cart`, `/policies/*`) or anchor targets.
- **Required Assets & Dependencies:**
  - Existing: `next`, `react`, `gsap`, `@gsap/react`, `lenis`, `lucide-react`, `tailwindcss`.
  - Required user input: Confirm `Recoleta` font files/license or approve serif fallback; confirm whether to remove `three`/`@react-three/*`; confirm SVG wordmark or temporary diamond + text wordmark.
- **Animation & Interaction Requirements:**
  - Single unified `Lenis` instance wired to `gsap.ticker` and `ScrollTrigger.update()`.
  - Floating liquid-glass header transitions subtly on scroll (`backdrop-filter` + CSS fallback for unsupported browsers), maintains readable contrast over dark/light sections, and respects `prefers-reduced-motion`.
  - Keyboard-accessible focus rings, Escape key closing mobile drawer, and zero scroll-lock traps.
- **Desktop & Mobile Considerations:**
  - Desktop (`>=1024px`): centered/floating pill liquid-glass header matching `PRD.md` 4.2 without crowding.
  - Mobile (`390px` and down to `320px`): compact logo + cart badge + menu button, minimum `44x44px` touch targets, no horizontal overflow, sticky header must not cover section anchors (`scroll-margin-top`).
- **Browser Verification Steps (User-Executable):**
  1. Run `npm run dev` (or use `--port 3001` if port `3000` is occupied) and open `http://localhost:3000` (or `:3001`) on desktop (`1440x900`) and mobile (`390x844` in DevTools).
  2. Verify brand palette tokens, heading serif + Manrope body fonts, and single floating liquid-glass header render without console errors or hydration warnings.
  3. Test keyboard navigation (`Tab`, `Shift+Tab`, `Enter`, `Escape`) on desktop header links and mobile drawer; verify focus stays trapped inside mobile drawer when open and returns cleanly on close.
  4. Toggle `prefers-reduced-motion: reduce` in DevTools Rendering panel and confirm smooth scrolling/transitions gracefully degrade.
  5. Confirm zero horizontal scrollbar at `390px`, `768px`, and `1440px`.
- **Acceptance Criteria:**
  - `npm run lint`, TypeScript check (`npx tsc --noEmit`), and `npm run build` pass with zero errors.
  - Single persistent header works across desktop and `390px` mobile without layout shift, overflow, or console warnings.
  - All placeholder business strings are clearly tagged `[PLACEHOLDER]` and no invented pricing/contact data appears.

---

### Stage 2: Asset Preparation & Media Pipeline *(PRD Stage 2)*
- **Objective:** Audit, clean/approve, organize, and optimize all visual runtime assets (`S01`–`S08`), validate hero frame sequence manifests and physics continuity, and establish the non-hardcoded asset manifest contract.
- **Features & Website Sections to Implement:**
  - Hero asset QA gate: inspect existing `public/frames/desktop/` and `public/frames/mobile/` (`343` frames each) against `PRD.md` 6.2 & 7.2; resolve `"Veo"` watermark, `K02` premature drips, and `K07` submerged-cookie ending (either regenerate/re-export clean master or obtain explicit user sign-off to proceed with current sequence for Release A prototype).
  - Extract/create dedicated `public/images/hero/poster.webp` (and mobile poster if cropped separately) for instant first-paint LCP.
  - Validate or regenerate mobile frame dimensions/crop (e.g., `960px` width or portrait-safe crop tested against `390px` overlay) and enforce byte/frame budgets.
  - Organize reference mockups (`design/references/M01`–`M08`) and source masters (`assets-source/`, excluded from production shipping if unused at runtime).
  - Prepare optimized runtime WebP/SVG assets for `S02` Kitchen, `S03` Bestsellers, `S04` Journey, `S05` Custom Orders, `S06` Seasonal, `S07` Visit, and `S08` Footer + `public/brand/` SVG logo.
  - Generate an asset inventory file documenting source, dimensions, license/verification status (`illustrative` vs. `verified real bakery media`), and destination path.
- **Files & Components to Create or Modify:**
  - Create/Verify: `public/images/hero/poster.webp`, `public/images/kitchen/*`, `public/images/bestsellers/*`, `public/images/baking-journey/*`, `public/images/custom-orders/*`, `public/images/seasonal/*`, `public/images/visit/*`, `public/images/footer/*`, `public/brand/logo.svg`.
  - Update (if hero frames are re-exported): `public/frames/desktop/manifest.json`, `public/frames/mobile/manifest.json`, and WebP frame sequences.
  - Create: `lib/assets/manifest.ts` (typed manifest loader/validator reading `frameCount`, `width`, `height`, `filenamePattern`, `startIndex`, `duration`, and optional scene boundaries without hardcoding frame numbers).
  - Create: `ASSET_INVENTORY.md` (tracking source, dimensions, alpha usage, license, and prototype vs. production status).
- **Required Assets & Dependencies:**
  - System CLI tools (`ffmpeg`, `ffprobe`) for inspecting/re-encoding any updated video/frame assets.
  - User-supplied or approved `design/references/` mockups, clean backgrounds, transparent cutouts, `S04` 4-stage photos, `S06` 4 bento photos, `S07` storefront photo (illustrative for Release A; real photo mandatory before Release B), and SVG brand mark.
- **Animation & Interaction Requirements:**
  - Establish verified keyframe-to-frame boundary mapping in manifest (if editorial timing differs from uniform scroll progress) so `S01` scrub maps accurately to real frame indices.
- **Desktop & Mobile Considerations:**
  - Desktop hero frames max `1920x1080`; mobile frames sized and cropped for mobile aspect/bandwidth constraints (`PRD.md` 7.2).
  - Verify total payload size and per-frame decoded memory budget before building `S01` canvas.
- **Browser Verification Steps (User-Executable):**
  1. Visually inspect `public/images/hero/poster.webp` and sample frames (`first`, `middle`, `last` for desktop and mobile) to confirm zero broken images, acceptable compression quality, and explicit sign-off on watermark/K02/K07 status.
  2. Open each `public/images/*` asset directly or on a temporary/dev asset check view (if created) to confirm transparent backgrounds have clean edges and no baked-in text/UI/logos.
  3. Confirm manifest JSON values (`frameCount`, `startIndex`, `filenamePattern`, `width`, `height`) match actual files on disk with zero gaps.
- **Acceptance Criteria:**
  - Zero missing or out-of-sequence frame files against `manifest.json`.
  - Asset QA gate signed off by user (either corrected frames or explicit prototype waiver for current `Veo`/K02/K07 frames).
  - All S02–S08 visual slots have valid optimized assets or explicitly tracked `[PLACEHOLDER]` image slots for Release A, and `ASSET_INVENTORY.md` distinguishes illustrative vs. verified real assets.

---

### Stage 3: S01 Hero — Cinematic Scroll Sequence *(PRD Stage 3)*
- **Objective:** Implement the full-viewport `S01 — Hero: Flourish Everyday` section driven by an HTML `<canvas>` scrubbed reversibly by vertical scroll via GSAP `ScrollTrigger`, with accessible HTML overlay copy, immediate poster render, progressive frame loading, and mobile/reduced-motion fallbacks.
- **Features & Website Sections to Implement:**
  - `S01` Hero section (`400vh` proposed desktop scroll height, tunable during testing) featuring:
    - Immediate `<img / poster>` background fallback before canvas readiness.
    - Responsive HTML `<canvas>` rendering desktop or mobile frame sequence from `manifest.json`.
    - Left-aligned editorial HTML overlay: `Freshly Baked` eyebrow, oversized `Flourish Everyday` serif headline, supporting verified/placeholder description covering cookies, bread, and brownies (`PRD.md` 1.3, 5 S01).
    - Primary `Order Now` (cream pill CTA) and secondary `Explore Menu` (outlined/glass CTA) leading directly to `/shop` (or catalogue anchor) without requiring animation completion.
    - Scroll indicator and optional unobtrusive progress indicator (no fake video play button).
- **Files & Components to Create or Modify:**
  - Create: `components/motion/ScrollSequence.tsx` (reusable canvas sequence engine: progressive/windowed frame prefetcher, LRU/bounded cache, concurrency cap, nearest-loaded-frame fallback, DPR-capped resize handler, `ScrollTrigger` scrub + pin).
  - Create: `components/sections/HeroSection.tsx` (HTML overlay, CTAs, reduced-motion static poster branch, mobile sizing).
  - Modify: `app/page.tsx` (render `HeroSection` as `S01`).
- **Required Assets & Dependencies:**
  - Verified `public/frames/desktop/*` + `manifest.json`, `public/frames/mobile/*` + `manifest.json`, `public/images/hero/poster.webp`.
  - `gsap` (`ScrollTrigger`), `@gsap/react`, `lucide-react`.
- **Animation & Interaction Requirements:**
  - Scroll forward and backward reversibly scrubs frame `0` to `frameCount - 1` using `manifest.json` metadata; pin releases cleanly into `S02` with zero layout jump.
  - Headline/copy may subtly translate/fade on scroll while primary shopping CTAs remain reachable and clickable throughout.
  - Windowed frame loader: loads poster + initial window immediately, prioritizes frames near current scroll index, limits concurrent fetches/decodes, releases distant frames if memory cap reached, and draws nearest loaded frame instead of blank canvas.
  - `prefers-reduced-motion: reduce`: disables pin and scrub, renders static high-res poster in normal document flow.
- **Desktop & Mobile Considerations:**
  - Desktop (`16:9`): negative space on left for typography; subject cookie/milk glass on right; DPR capped (e.g., `Math.min(window.devicePixelRatio, 2)`).
  - Mobile (`390px`): use mobile sequence/poster, shorter pin height or poster-safe composition using `100svh`/`100dvh` to avoid iOS Safari address-bar jump, ensuring text and CTAs never collide destructively with the cookie/glass focal point or extend below the fold unreachable.
- **Browser Verification Steps (User-Executable):**
  1. Hard-reload `http://localhost:3000` with DevTools Network throttled (`Slow 4G`): verify poster appears immediately with zero blank black/white flash.
  2. Slowly scroll down through `S01` and back up to the top: verify smooth reversible playback, zero dropped/blank frames, and clean unpin into `S02`.
  3. Click `Order Now` and `Explore Menu` immediately at scroll `0%` without scrolling through the hero: verify instant navigation without scroll lock.
  4. Test on `390x844` mobile emulation and real phone if available: verify readable contrast, accessible button sizes, and zero horizontal scroll.
  5. Enable `prefers-reduced-motion: reduce` and reload: verify static poster, no pinning, and normal vertical scroll.
- **Acceptance Criteria:**
  - LCP poster renders before frame sequence finishes loading.
  - Zero blank canvas frames during fast or throttled scroll; bounded memory usage verified in DevTools Memory/Performance tab.
  - Clean pin entry/release on desktop and mobile; all CTAs keyboard-focusable (`aria-label`/focus ring) and functional at any scroll position.

---

### Stage 4: S02 Explore Our Kitchen & S03 Bestsellers *(PRD Stage 4)*
- **Objective:** Build `S02 — Explore Our Kitchen: From Our Oven to Your Table` (multi-layer depth parallax category showcase) and `S03 — Bestsellers: Customer Favourites` (interactive 3D-perspective coverflow product carousel).
- **Features & Website Sections to Implement:**
  - `S02` Explore Our Kitchen (`From Our Oven to Your Table`):
    - Asymmetric multi-depth composition (`PRD.md` 5 S02) on warm terracotta/blush backdrop with independent floating layers (background texture, crumbs/wheat/flour particles, glass ribbons, asymmetric glass category cards for confirmed categories: Cookies, Brownies, Bread; extra categories hidden/placeholder until confirmed).
    - Real HTML `GlassCard` surfaces with category title, short `[PLACEHOLDER]`/verified description, Lucide icon, and arrow linking to `/shop?category=...`.
  - `S03` Bestsellers (`Customer Favourites` / editorial featured picks):
    - Centered foreground product card with angled side cards using CSS 3D perspective + GSAP `Draggable`.
    - Previous/next arrow buttons, pagination dots/active index indicator, product name, `[PLACEHOLDER]` price/unit (`PRD.md` 5 S03 warns `₹149` is unapproved), `View Product` link, and `Add to Cart` feedback hook (connected to prototype cart state/drawer).
    - No fake "Bestseller" badge unless backed by real sales data (`PRD.md` 2.1 F15, 5 S03).
- **Files & Components to Create or Modify:**
  - Create: `components/motion/ParallaxLayer.tsx` (reusable ScrollTrigger transform layer with configurable speed/depth and reduced-motion bypass).
  - Create: `components/sections/KitchenSection.tsx` (`S02`).
  - Create: `components/motion/CoverflowCarousel.tsx` (reusable GSAP `Draggable` + CSS 3D perspective coverflow with keyboard arrow support and touch scroll-direction locking).
  - Create: `components/sections/BestsellersSection.tsx` (`S03`).
  - Create: `components/ui/ProductCard.tsx` and temporary `lib/data/mockCatalogue.ts` (strictly tagged `[PLACEHOLDER]` for Release A only, replaced in Stage 7).
  - Modify: `app/page.tsx` (integrate `S02` and `S03`).
- **Required Assets & Dependencies:**
  - `public/images/kitchen/*` (clean background, transparent cookie/brownie/bread cutouts, crumbs/wheat/ribbons).
  - `public/images/bestsellers/*` (consistent product cutouts/photos).
  - `gsap` (`ScrollTrigger`, `Draggable`), `lucide-react`.
- **Animation & Interaction Requirements:**
  - `S02`: Distinct parallax speeds across background, mid-ground product layers, and foreground accents; zero coverflow/carousel overlap; all category cards remain legible and clickable throughout scroll.
  - `S03`: Drag/swipe horizontally, click side cards, click Prev/Next arrows, or use Left/Right arrow keys when focused; smooth depth/scale/rotation/z-index transitions; drag threshold prevents accidental `Add to Cart` clicks on drag release; no forced autoplay.
  - `prefers-reduced-motion: reduce`: disables `S02` parallax displacement and simplifies `S03` transitions to instant/opacity swaps.
- **Desktop & Mobile Considerations:**
  - `S02` Mobile: switch asymmetric floating arrangement to clean stacked/2-column responsive grid, reduce/hide overlapping decorative crumbs so text and tap targets stay unobstructed.
  - `S03` Mobile: show 1 primary centered card with subtle edge preview; `Draggable` must allow vertical page scrolling when swipe angle is vertical (`allowNativeTouchScrolling: true` / axis detection).
- **Browser Verification Steps (User-Executable):**
  1. Scroll through `S02`: confirm layers move at different speeds (background slowest, foreground fastest) and every category card is clickable without decorative elements blocking clicks.
  2. In `S03`, test dragging horizontally with mouse, clicking side cards, clicking Prev/Next buttons, and pressing Left/Right keyboard arrows.
  3. Verify dragging a card does **not** accidentally trigger `Add to Cart` or navigate away.
  4. On `390x844` mobile view, verify vertical touch scrolling over `S03` still scrolls the page smoothly while horizontal swipes advance the coverflow.
- **Acceptance Criteria:**
  - Distinct visual effects between `S02` (multi-layer parallax) and `S03` (3D coverflow), matching `PRD.md` 6.1.
  - All controls reachable via keyboard and touch; zero hover-only interactions.
  - Placeholder prices/copy clearly marked `[PLACEHOLDER]`; `npm run build` and `npm run lint` pass.

---

### Stage 5: S04 Baking Journey & S05 Custom Orders *(PRD Stage 5)*
- **Objective:** Implement `S04 — Baking Journey: From Flour to Flavour` (pinned horizontal storytelling track) and `S05 — Custom Orders: Bakes for Every Occasion` (interactive pointer-reactive liquid-glass tilt section with custom enquiry funnel).
- **Features & Website Sections to Implement:**
  - `S04` Baking Journey (`From Flour to Flavour`):
    - 4-scene horizontal editorial storytelling panels: (1) Ingredients, (2) Kneading/Preparation, (3) Baking, (4) Freshly Baked (`PRD.md` 5 S04).
    - Header + step markers + progress bar + optional `Our Story` link (avoiding unverified claims; `[PLACEHOLDER]` story text until verified).
    - Optional decorative connecting CSS/SVG line between stages (non-interactive, `aria-hidden="true"`).
  - `S05` Custom Orders (`Bakes for Every Occasion`):
    - Celebration cake centerpiece with surrounding layered liquid-glass option panels (`[PLACEHOLDER]` occasion examples: Birthdays, Gifting, Party Desserts, Corporate — marked illustrative pending verification), heading/copy, `Place a Custom Order / Enquire Now` CTA (prefilling `/custom-orders?occasion=...` prototype route) and direct WhatsApp `[PLACEHOLDER]` link.
- **Files & Components to Create or Modify:**
  - Create: `components/motion/HorizontalScroll.tsx` (reusable ScrollTrigger pinned horizontal track computing `track.scrollWidth - viewportWidth` dynamically on mount/resize, single pin per section).
  - Create: `components/sections/JourneySection.tsx` (`S04`).
  - Create: `components/motion/GlassTilt.tsx` (Pointer Events + CSS 3D perspective + GSAP smoothing tilt & specular highlight tracking, resetting cleanly on `pointerleave`, disabled on coarse pointers/reduced motion).
  - Create: `components/sections/CustomOrdersSection.tsx` (`S05`).
  - Create/Update: `app/custom-orders/page.tsx` (prototype enquiry UI for Release A, wired to live backend in Stage 9).
  - Modify: `app/page.tsx` (integrate `S04` and `S05`).
- **Required Assets & Dependencies:**
  - `public/images/baking-journey/*` (4 horizontal-friendly warm photographic scenes).
  - `public/images/custom-orders/*` (warm backdrop, celebration cake centerpiece, optional gift/floral cutouts).
  - `gsap` (`ScrollTrigger`), `@gsap/react`, `lucide-react`.
- **Animation & Interaction Requirements:**
  - `S04`: Vertical scroll translates the horizontal track smoothly via `ScrollTrigger` pin and releases cleanly after Panel 4 with zero document-wide horizontal scrollbar (`overflow-x: clip`, not breaking `position: sticky`).
  - `S05`: Gentle cursor-reactive 3D tilt + moving glass specular highlight on desktop fine pointers; smooth return to rest on pointer leave; zero layout shift during tilt.
  - `prefers-reduced-motion: reduce`: disables `S04` pinning (shows all 4 stages in static responsive layout) and disables `S05` tilt/highlight motion.
- **Desktop & Mobile Considerations:**
  - `S04` Mobile (`<768px` or coarse pointer): switch from pinned horizontal scroll-jacking to a native swipeable horizontal scroll container (`scroll-snap-type: x mandatory`) or stacked vertical cards with clear step indicators so mobile users are never trapped.
  - `S05` Mobile/Touch: no cursor tilt; render crisp static glass cards with clear tap targets.
- **Browser Verification Steps (User-Executable):**
  1. On desktop (`1440x900`), scroll from `S03` into `S04`: confirm track pins cleanly, advances smoothly through all 4 scenes without cutting off Panel 4, and releases smoothly into `S05`.
  2. Resize desktop browser window mid-page (or toggle DevTools widths): verify `ScrollTrigger.refresh()` recalculates horizontal travel distance without clipping or overlapping `S05`.
  3. Confirm zero horizontal scrollbar on `document.documentElement` (`S04` must not cause document-level horizontal overflow).
  4. Hover/move pointer across `S05` glass cards: confirm subtle 3D tilt and highlight reflection smoothly follow pointer and reset on mouse leave.
  5. Test `S04` and `S05` at `390x844` mobile: confirm swipe/stack navigation works cleanly without pinning glitches.
- **Acceptance Criteria:**
  - Every `S04` stage is reachable and readable; no scroll trap or horizontal overflow.
  - `S05` glass UI passes contrast and focus-ring visibility checks; enquiry CTA passes selected category to `/custom-orders`.
  - `npm run lint` and `npm run build` pass.

---

### Stage 6: S06 Seasonal Specials, S07 Visit Our Bakery & S08 Footer *(PRD Stage 6 — Completes Release A)*
- **Objective:** Implement the final three homepage sections (`S06`, `S07`, `S08`) plus a prototype `CartDrawer`, completing the full 8-section Release A visual prototype.
- **Features & Website Sections to Implement:**
  - `S06` Seasonal Specials (`Limited Time Delights`):
    - True CSS Grid asymmetric bento layout: 1 large featured tile (`row-span-2`), 1 wide `16:9` tile, and 2 smaller square tiles (`PRD.md` 5 S06).
    - Lighter Vanilla Cream (`#FFF5E8`) surface variation balanced against warm brand accents (pending final `S06` balance confirmation `[TBD]`).
    - Illustrative `[PLACEHOLDER]` items labeled clearly as seasonal/editorial preview; links to `/shop` or `/shop/[slug]`. Designed so empty seasonal state gracefully hides or swaps to featured collections later.
  - `S07` Visit Our Bakery:
    - Split editorial composition with arched storefront/interior image (`M07` variant configurable via prop/layout switch pending final left/right choice `[TBD]`), verified/placeholder address, opening hours, phone, `Get Directions` link, and `Chat on WhatsApp` CTA (`[PLACEHOLDER]` tags enforced; no unverified café/coffee/seating claims).
  - `S08` Footer (`Kinetic Typography`):
    - Chocolate Brown (`#43271E`) / Terracotta backdrop, quick links, support/contact (`[PLACEHOLDER]`), policy links, social links (`[PLACEHOLDER]`), copyright, optional slow pauseable tagline marquee (`Freshly baked. Happily shared.`), and oversized cropped `Crumb & Bloom` wordmark.
    - **No newsletter signup form** unless explicitly approved by user (`PRD.md` 3.3, 4.3).
  - Prototype `CartDrawer`: slide-over cart drawer allowing `Add to Cart` testing from `S03`/`S06` with local state persistence (`localStorage`) and clear notice that commerce checkout activates in Stage 8.
- **Files & Components to Create or Modify:**
  - Create: `components/motion/MaskReveal.tsx` (CSS `clip-path` + scale ScrollTrigger reveal with reduced-motion and browser fallbacks).
  - Create: `components/motion/KineticText.tsx` (GSAP text/wordmark mask reveal + optional pauseable CSS marquee).
  - Create: `components/sections/SeasonalSection.tsx` (`S06`).
  - Create: `components/sections/VisitSection.tsx` (`S07`).
  - Create: `components/layout/Footer.tsx` (`S08`).
  - Create: `components/cart/CartContext.tsx` and `components/cart/CartDrawer.tsx` (client cart state + accessible drawer).
  - Modify: `app/layout.tsx`, `app/page.tsx` (complete `S01`–`S08` homepage assembly + `CartDrawer`).
- **Required Assets & Dependencies:**
  - `public/images/seasonal/*`, `public/images/visit/*`, `public/brand/logo.svg`, `public/images/footer/*`.
  - `gsap` (`ScrollTrigger`, optional `SplitText`), `@gsap/react`, `lucide-react`.
- **Animation & Interaction Requirements:**
  - `S06`: Staggered `clip-path` mask reveal on viewport entry; subtle image zoom inside `overflow-hidden` cards on hover without grid layout shift.
  - `S07`: Cinematic arched `clip-path` reveal + slow subtle scale on scroll entry; text and contact CTAs remain visible/accessible regardless of reveal timing.
  - `S08`: Oversized `Crumb & Bloom` kinetic wordmark reveal on footer entry; if tagline marquee is enabled, include visible Pause/Play toggle and stop under `prefers-reduced-motion`.
- **Desktop & Mobile Considerations:**
  - `S06`: Desktop 3-col/2-row asymmetric bento -> Tablet 2-col -> Mobile 1-col stack; zero clipped text.
  - `S07`: Image and practical contact/directions stack cleanly on mobile; clickable `tel:` / WhatsApp / maps links with `44px+` tap targets.
  - `S08`: Link columns stack cleanly; oversized wordmark scales via `clamp()`/`vw` within container bounds so zero horizontal overflow occurs at `320px`–`1920px`.
- **Browser Verification Steps (User-Executable):**
  1. Perform a full top-to-bottom scroll walkthrough of `/` (`S01` through `S08`) on desktop (`1440x900`) and mobile (`390x844`): verify each of the 8 sections exhibits its distinct animation (`PRD.md` 6.1) with no repetitive glass-card row monotony.
  2. Hover over `S06` bento tiles and verify subtle zoom does not shift neighboring grid items.
  3. Scroll into `S07` and `S08`: verify arched mask reveal, kinetic wordmark reveal, pause button on marquee (if enabled), and absence of any unapproved newsletter input.
  4. Test adding/updating/removing items in `CartDrawer` from `S03` and verify cart badge count updates in the persistent header and persists across page reload.
  5. Run full-page `prefers-reduced-motion: reduce` test across all 8 sections.
- **Acceptance Criteria:**
  - All 8 homepage sections implemented, responsive, and keyboard/screen-reader navigable.
  - Zero `[PLACEHOLDER]` gaps disguised as real prices/addresses/hours; zero newsletter unless approved.
  - **Milestone Gate — Release A Visual Prototype Sign-Off** before installing backend/commerce integrations.

---

### Stage 7: Backend Setup, Auth & Public Catalogue *(PRD Stage 7)*
- **Objective:** Provision the production backend (`Supabase` PostgreSQL, Auth, Storage—or confirm approved provider), enforce Row-Level Security (RLS) and server-only boundaries, replace prototype mock data with real database-driven catalogue/content, and build `/shop`, `/shop/[slug]`, `/our-story`, `/visit`, `/login`, `/account`, and `/policies/*`.
- **Features & Website Sections to Implement:**
  - Database schema & migrations: `categories`, `products`, `product_variants`, `product_media`, `store_settings`, `service_zones`, `daily_capacity_slots`, `customers`, `customer_addresses`, `user_roles`, `audit_events`.
  - Authentication & RBAC (`PRD.md` 2.4): customer login/registration (using user-approved sign-in method, e.g., email OTP/magic link or email+password), owner/admin role enforcement, optional staff role, redirect back to intended route on session expiry.
  - Public storefront pages (`PRD.md` 4.1, 5):
    - `/shop`: category filter, keyword search (`F03`), pagination/loading, empty/no-result recovery, clear out-of-stock/unavailable badges (`F02`).
    - `/shop/[slug]`: product gallery, verified description, price, weight/unit, variant selector, verified ingredients/allergens (`F04`), availability/lead-time notice, quantity picker, `Add to Cart`.
    - `/our-story` and `/visit`: backed by verified store settings/content (or clean anchored redirect if separate pages duplicate homepage).
    - `/policies/privacy`, `/policies/terms`, `/policies/delivery`, `/policies/refunds`: verified legal/policy content (`F19`).
    - `/account`, `/account/orders`, `/account/orders/[id]`: authenticated customer profile, saved addresses, and private order history (`F07`).
  - Connect Homepage `S02`, `S03`, `S06`, `S07`, `S08` to real published records (hiding inactive/unverified items instead of exposing mock data).
  - Next.js 16 Cache Components compliance: wrap dynamic session/availability reads in `<Suspense>` and apply `"use cache"` + `revalidateTag` for catalogue reads without stale stock leakage.
- **Files & Components to Create or Modify:**
  - Install: `@supabase/supabase-js`, `@supabase/ssr` (upon provider confirmation).
  - Create: `supabase/migrations/*`, `lib/supabase/server.ts`, `lib/supabase/client.ts`, `lib/supabase/admin.ts` (service role strictly server-only), `lib/auth/guards.ts`, `lib/services/catalogue.ts`.
  - Create/Update: `app/shop/page.tsx`, `app/shop/[slug]/page.tsx`, `app/our-story/page.tsx`, `app/visit/page.tsx`, `app/login/page.tsx`, `app/account/page.tsx`, `app/account/orders/page.tsx`, `app/account/orders/[id]/page.tsx`, `app/policies/[slug]/page.tsx`, `.env.example` (variable names only, zero secrets committed).
  - Remove/Retire: `lib/data/mockCatalogue.ts` (ensure zero fictional commerce products appear in live builds).
- **Required Assets & Dependencies:**
  - Supabase project credentials (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, server-only `SUPABASE_SERVICE_ROLE_KEY`).
  - Verified product catalog data, prices, weights/units, ingredients/allergens, real bakery photography, verified store details, and reviewed policy copy.
- **Animation & Interaction Requirements:**
  - Keep `/shop`, `/shop/[slug]`, `/account`, and `/login` fast, functional, and motion-light (subtle transitions only; zero heavy scroll pins).
- **Desktop & Mobile Considerations:**
  - `/shop` responsive grid (1–2 cols mobile, 3–4 cols desktop), accessible filter drawers/chips on mobile, sticky mobile `Add to Cart` or clear action placement on `/shop/[slug]`.
- **Browser Verification Steps (User-Executable):**
  1. Browse `/shop`, filter by category, search for a product name and a nonsense string (verify clean no-result recovery).
  2. Open `/shop/[slug]`, switch variants (if present), inspect ingredients/allergens, and test an unavailable/out-of-stock product state.
  3. Sign in at `/login`, visit `/account`, and attempt to open another user's `/account/orders/[id]` or `/admin` as a non-admin user: confirm strict denial/403/redirect.
  4. Verify `next build` succeeds cleanly with `cacheComponents: true` without dynamic-data caching errors.
- **Acceptance Criteria:**
  - All catalogue items, prices, and store info come from verified backend records; zero unverified mock prices exposed.
  - RLS policies verified so unauthenticated/customer roles cannot mutate catalogue or read other customers' records.

---

### Stage 8: Commerce Flow — Cart, Fulfilment, Slots, Coupons & Payments *(PRD Stage 8)*
- **Objective:** Implement the full end-to-end transactional commerce pipeline: server-validated cart, guest & authenticated checkout, pickup vs. local delivery serviceability, scheduled pre-order capacity reservation, server-side coupons, Razorpay online payment + idempotent webhook verification, offline COD/pay-at-pickup, and secure order confirmation/status lookup.
- **Features & Website Sections to Implement:**
  - Server-side Cart Revalidation (`F05`): validate current product availability, variant prices, and subtotal before checkout submission; prompt user cleanly on price/stock changes.
  - Checkout (`/checkout`, `F06`, `F08`, `F09`, `F16`):
    - Guest checkout without forced account creation + auto-prefill if signed in.
    - Fulfilment choice: **Pickup** vs. **Local Delivery** (PIN code/zone serviceability check, minimum order, delivery fee rules).
    - **Scheduled Pre-Order Date & Time Slot** picker respecting lead times, cutoff times, and remaining slot capacity.
    - **Coupon / Offer** input (`F16`) validated server-side against expiry, min spend, and usage limits.
    - Payment methods (`F10`, `F11`): **Razorpay** (UPI, cards, net banking) and **Offline** (Cash on Delivery / Pay at Bakery per admin-configured eligibility).
  - Atomic Checkout & Payment APIs:
    - Transactional capacity reservation (preventing concurrent overselling, `PRD.md` 2.3) with reservation expiry handling.
    - Immutable order-line snapshots (`product_name`, `unit`, `price`, `quantity`).
    - Razorpay order creation, client checkout launch, server-side signature verification (`/api/payments/razorpay/verify`), and idempotent authenticated webhook (`/api/webhooks/razorpay`) reconciling `pending` / `paid` / `failed` states without duplicate orders or double charges.
    - Offline orders recorded as accepted/confirmed with `payment_status = unpaid` (distinct from order status).
  - Order Confirmation & Guest Lookup (`/order/confirmation`, `F13`):
    - Displays order reference, fulfilment details, and verified payment status (showing `Pending verification`—never `Success`—if callback is delayed).
    - Secure verification mechanism for guest order lookup (`PRD.md` 2.4 — e.g., signed/hashed lookup token + email/phone verification, never sequential/predictable IDs).
    - Optional transactional email notification (`Resend`) on confirmed orders if configured.
- **Files & Components to Create or Modify:**
  - Install: `razorpay`, `resend` (if email approved), `zod` (recommended for strict API input validation).
  - Create: `supabase/migrations/*` (`orders`, `order_lines`, `payments`, `refunds`, `gateway_events`, `coupons`, `coupon_redemptions`, `slot_reservations` + atomic SQL RPC functions).
  - Create: `app/cart/page.tsx`, `app/checkout/page.tsx`, `app/order/confirmation/page.tsx`, `app/order/status/page.tsx`.
  - Create: `app/api/cart/validate/route.ts`, `app/api/checkout/route.ts`, `app/api/payments/razorpay/verify/route.ts`, `app/api/webhooks/razorpay/route.ts`, `app/api/orders/lookup/route.ts`.
  - Create: `lib/services/pricing.ts`, `lib/services/fulfilment.ts`, `lib/services/razorpay.ts`, `lib/services/notifications.ts`.
- **Required Assets & Dependencies:**
  - Razorpay Sandbox `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET` (server-only except public Key ID).
  - Resend API key & verified sender domain (if transactional email approved).
  - Business rules input: delivery PIN codes/fees, cutoffs, lead times, slot capacities, COD eligibility, tax/GST configuration, coupon rules.
- **Animation & Interaction Requirements:**
  - **Zero cinematic animations** in cart/checkout (`PRD.md` 2.5, 6.3). Focus on clear multi-step/single-page form ergonomics, inline validation, loading spinners, and safe retry states.
- **Desktop & Mobile Considerations:**
  - Mobile-first checkout layout: sticky/accessible order summary toggle, numeric/tel/email input keyboards, clear error banners above fold, zero payment modal clipping on `390px` viewports.
- **Browser Verification Steps (User-Executable):**
  1. Add items to cart, open `/cart` and `/checkout` as a guest user.
  2. Test invalid PIN code for delivery -> verify clear prompt to fix address or switch to pickup.
  3. Test applying valid, expired, and ineligible coupons -> verify exact server-calculated discount.
  4. Complete a **Razorpay Sandbox** test payment -> verify server verification + `/order/confirmation` shows `Paid / Verified` and exact order snapshot.
  5. Cancel/fail a Razorpay payment attempt -> verify retry works without creating duplicate order or double-deducting slot capacity.
  6. Place an **Offline (COD / Pay at Pickup)** order -> verify order confirms while payment status clearly shows `Unpaid / Due at delivery or pickup`.
  7. Test guest order lookup with invalid vs. valid verification details -> confirm unauthorized lookup fails cleanly.
- **Acceptance Criteria:**
  - Server-side price, coupon, zone, cutoff, and atomic slot capacity checks verified via integration tests.
  - Razorpay signature + idempotent webhook tested against duplicate delivery and delayed callback states.
  - Order and payment lifecycles remain strictly separated.

---

### Stage 9: Admin Dashboard & Custom Order Workflow *(PRD Stage 9)*
- **Objective:** Build the authenticated `/admin` operations suite (`PRD.md` 2.5) and complete the end-to-end customized baking enquiry → quotation → customer acceptance → advance payment workflow (`F12`).
- **Features & Website Sections to Implement:**
  - Protected `/admin` layout & role guard (`owner/admin` and optional `staff` permissions with audit logging on critical mutations).
  - Admin Modules (`PRD.md` 2.5):
    - `/admin`: Operational Overview (live order counts, revenue/payment breakdown, low/unavailable items from real DB records).
    - `/admin/products` & `/admin/categories`: Create/edit/archive products, variants, prices, availability, and `/admin/media` uploads (with type/size validation) preserving historical order snapshots.
    - `/admin/inventory` & `/admin/pre-orders`: Manage stock/availability, daily/slot capacity limits, cutoffs, and production calendar.
    - `/admin/orders` & `/admin/delivery`: Search/filter orders, inspect line snapshots, advance allowed order statuses, manually record offline payment collection only when received, update delivery/pickup status, manage cancellations/refunds (releasing reservations and reconciling gateway records).
    - `/admin/custom-orders`: Review custom baking enquiries (`F12`), prepare & send quotations (amount, advance %, expiry, notes), track customer acceptance, trigger Razorpay advance payment link/checkout, and confirm production booking.
    - `/admin/customers`: Authorized customer list and order history (minimum necessary PII).
    - `/admin/promotions`: Create/toggle/schedule coupons and offers (`F16`).
    - `/admin/settings`: Store address, opening hours, WhatsApp number, delivery zones/charges, timing cutoffs, and policy content.
  - Customer-facing `/custom-orders` completion: validated enquiry form + direct WhatsApp route + secure customer quote-review & advance-payment page (`/custom-orders/quote/[token]`).
- **Files & Components to Create or Modify:**
  - Create: `supabase/migrations/*` (`custom_enquiries`, `custom_quotes`, `audit_logs` + storage bucket policies).
  - Create: `app/admin/layout.tsx`, `app/admin/page.tsx`, `app/admin/products/page.tsx`, `app/admin/categories/page.tsx`, `app/admin/inventory/page.tsx`, `app/admin/orders/page.tsx`, `app/admin/delivery/page.tsx`, `app/admin/pre-orders/page.tsx`, `app/admin/custom-orders/page.tsx`, `app/admin/customers/page.tsx`, `app/admin/promotions/page.tsx`, `app/admin/media/page.tsx`, `app/admin/settings/page.tsx`.
  - Create: `app/custom-orders/quote/[token]/page.tsx` and server actions / API routes (`app/api/admin/*`, `app/api/custom-orders/*`).
- **Required Assets & Dependencies:**
  - Confirmed custom order fields, advance payment %, quote expiry policy, attachment rules, refund rules, and staff permission boundaries.
- **Animation & Interaction Requirements:**
  - Functional, responsive, motion-light admin UI (`PRD.md` 2.5): data tables on desktop / cards on mobile, confirmation modals for destructive/payment/cancellation actions, explicit loading/empty/error states.
- **Desktop & Mobile Considerations:**
  - Admin must be usable on both desktop (store office) and mobile/tablet (kitchen/delivery updates): responsive sidebar/drawer navigation, card views for orders/deliveries on small screens, clear status badges.
- **Browser Verification Steps (User-Executable):**
  1. Log in as Admin and open `/admin`: verify overview numbers match actual test orders in the database.
  2. Create/edit a product price and availability in `/admin/products` -> confirm `/shop` reflects changes while previously placed test orders retain their original snapshot prices.
  3. Update an offline order status and record payment collection in `/admin/orders` -> confirm audit log records the action and payment status flips from `Unpaid` to `Paid`.
  4. Submit a custom baking enquiry on `/custom-orders`, review & quote it in `/admin/custom-orders`, open the customer quote link, accept, and pay the advance via Razorpay sandbox.
  5. Test accessing `/admin/*` and `/api/admin/*` while logged out or logged in as a regular customer -> confirm hard block (`401`/`403`/redirect).
- **Acceptance Criteria:**
  - All 11 admin modules operational, role-restricted, and audit-logged for critical actions.
  - Custom enquiry → quote → advance payment → booking confirmation works end-to-end.
  - Historical orders remain immutable against subsequent catalogue price/name edits.

---

### Stage 10: End-to-End QA, Accessibility, Performance & Security Testing *(PRD Stage 10)*
- **Objective:** Execute comprehensive automated and manual verification across desktop/mobile browsers, accessibility (`WCAG 2.2 AA`), security/authorization, concurrency/failure paths, performance budgets, and verified business content before deployment.
- **Features & Website Sections to Implement:**
  - Install and configure Playwright end-to-end test suite covering critical customer and admin journeys:
    - Homepage `S01`–`S08` rendering, scroll progress, coverflow drag/buttons, horizontal pin release, reduced-motion fallback.
    - Catalogue search/filter, variant selection, cart persistence, guest & customer checkout (Razorpay sandbox + offline), payment retry on failure, coupon edge cases, concurrent slot capacity limits.
    - Custom order submission → admin quote → advance payment.
    - Security & RBAC: unauthorized `/admin/*` API/UI rejection, IDOR prevention on `/account/orders/[id]` and guest lookup, Razorpay invalid-signature webhook rejection, rate-limiting on abuse-prone endpoints (`PRD.md` 9).
  - Accessibility audit (keyboard-only traversal, screen-reader landmarks/ARIA labels, contrast check on glass surfaces, `prefers-reduced-motion`).
  - Performance & memory profiling (Lighthouse/Web Vitals: target `LCP <= 2.5s`, `INP <= 200ms`, `CLS <= 0.1`, throttled 4G frame loading, canvas decode memory check on mobile).
  - SEO metadata & crawler rules (`sitemap.xml`, `robots.txt` blocking `/admin`, `/account`, `/checkout`, `/order/*`, verified JSON-LD business/product schema).
  - Content audit: confirm **zero** `[PLACEHOLDER]` or `[TBD]` strings remain on any public production route.
- **Files & Components to Create or Modify:**
  - Install: `@playwright/test` (devDependency).
  - Create: `playwright.config.ts`, `tests/e2e/*.spec.ts`, `app/sitemap.ts`, `app/robots.ts`, `app/not-found.tsx`, `app/error.tsx`.
  - Modify: Any components/routes requiring defect fixes surfaced during QA.
- **Required Assets & Dependencies:**
  - Verified final business copy, legal/policy approvals, real storefront/product photography, and final domain/SEO metadata.
- **Animation & Interaction Requirements:**
  - Verify zero jank, zero memory leaks across repeated route transitions (`/` → `/shop` → `/`), and strict compliance with `prefers-reduced-motion`.
- **Desktop & Mobile Considerations:**
  - Cross-browser matrix: Chrome (desktop/Android), Safari (macOS/iOS), Firefox, Edge; `320px`, `390px`, `768px`, `1280px`, `1440px+` viewports in portrait and landscape.
- **Browser Verification Steps (User-Executable):**
  1. Run `npx playwright test` and review pass/fail report across desktop and mobile device profiles.
  2. Manually verify `/` and `/checkout` on a physical mobile phone (especially iOS Safari) for smooth scroll, touch gestures, and zero stuck pins.
  3. Inspect `view-source` / DevTools Lighthouse on `/` and `/shop` for meta tags, `robots.txt` exclusions, and Core Web Vitals scores.
  4. Review every public page copy to confirm real prices, real address/hours/phone, real ingredients/allergens, and approved policy text.
- **Acceptance Criteria:**
  - All critical Playwright E2E, security, concurrency, and failure-path tests pass after the final edit.
  - Zero critical/high accessibility, security, or layout defects.
  - Zero `[PLACEHOLDER]` or unverified mockup claims left in public UI; any untested browsers/devices explicitly documented in `PROGRESS.md`.

---

### Stage 11: Staging/Production Deployment & Launch Readiness *(PRD Stage 11)*
- **Objective:** Deploy the verified commercial application to staging and production (recommended `Vercel`), configure live credentials/webhooks/backups/monitoring, run production smoke tests, and obtain owner launch sign-off.
- **Features & Website Sections to Implement:**
  - Environment separation (`preview/staging` vs. `production`): configure environment variables (`Supabase`, `Razorpay` live keys & live webhook URL, `Resend` verified domain, optional `Sentry` if approved).
  - Custom domain DNS, SSL, canonical URLs, and cache/CDN headers for `/frames/*` and `/images/*` static assets.
  - Production database backup schedule, migration verification, and documented rollback procedure.
  - Post-deploy production smoke tests (storefront load, catalogue query, small live ₹1/test verification or sandbox staging parity check, Razorpay live webhook signature check, admin auth check).
- **Files & Components to Create or Modify:**
  - Create/Update: `DEPLOYMENT.md` or runbook section (environment variable checklist, webhook endpoints, backup/rollback steps), `vercel.json` (if static asset cache headers needed).
- **Required Assets & Dependencies:**
  - Hosting account (`Vercel` or approved alternative), custom domain, Razorpay Live KYC/merchant approval, Supabase production plan/backups, verified email sender domain.
- **Animation & Interaction Requirements:**
  - Verify production minified bundle + CDN caching delivers fast hero poster LCP and smooth frame streaming over real cellular connections.
- **Desktop & Mobile Considerations:**
  - Smoke-test live production URL on desktop and mobile cellular network before DNS cutover / public announcement.
- **Browser Verification Steps (User-Executable):**
  1. Open staging URL and verify all pages, assets, and Razorpay sandbox checkout end-to-end.
  2. After production deploy, verify `https://<domain>/` loads with valid SSL, hero poster renders rapidly, `/shop` displays real products, `/visit` has accurate map/WhatsApp links, and `/admin` rejects unauthenticated access.
  3. Execute final owner sign-off checklist (refund/cancellation SOP, order notification workflow, backup restore readiness).
- **Acceptance Criteria:**
  - Staging and production deployments succeed cleanly with verified environment separation.
  - Production smoke tests pass; live Razorpay webhook active and returning `200 OK` on valid signed events.
  - Rollback plan documented and owner sign-off recorded in `PROGRESS.md`.

---

## 4. Open-Items Checklist Requiring User Input

Items below cannot be invented or assumed and must be confirmed before their respective stage gates:

### A. Missing Specification & Repo Decisions (Needed Before Stage 1 / Stage 2)
- [ ] Supply `DESIGN.md` (currently missing from project root) or confirm `PRD.md` Sections 3–7 serve as the sole design spec.
- [ ] Confirm whether unused 3D dependencies in `package.json` (`three`, `@react-three/fiber`, `@react-three/drei`, `@types/three`) should be removed in Stage 1 per `PRD.md` 8.1.
- [ ] Confirm `Recoleta` font files/license or approve an alternative serif display font (`PRD.md` 3.1).
- [ ] Provide/approve final SVG wordmark & diamond motif (`public/brand/logo.svg`) and tagline (`Freshly baked. Happily shared.`).
- [ ] Decide on Hero `public/frames/` QA gate: regenerate frames to remove `"Veo"` watermark, fix `K02` premature drips, fix `K07` ending pose, and produce portrait-friendly mobile crop — **or** explicitly approve using existing 343 frames for Release A prototype only (`PRD.md` 6.2, 7.2).

### B. Visual Variants & Section Scope (Needed Before Stage 2 / Stage 6)
- [ ] Provide `design/references/` (`M01`–`M08`) and source visual assets for `S02`–`S08` (clean backgrounds, cutouts, 4-stage baking photos, 4 bento photos).
- [ ] Select final `M07` Visit layout variant (image left vs. image right) (`PRD.md` 3.3, 5 S07).
- [ ] Confirm `S06` Seasonal Specials background balance (lighter Vanilla Cream variation vs. warm terracotta) (`PRD.md` 5 S06).
- [ ] Confirm optional features: footer newsletter (currently excluded per `PRD.md` 3.3), customer reviews (`F17`), footer tagline marquee, and whether `/our-story` & `/visit` start as homepage anchors or dedicated routes (`PRD.md` 4.1).

### C. Business Identity, Catalogue & Store Info (Mandatory Before Stage 7 / Release B)
- [ ] Confirm legal business name, trademark/domain availability, and food licensing/FSSAI details (`PRD.md` 1.1, 12).
- [ ] Provide verified bakery street address, Google Maps coordinates/link, phone number, WhatsApp number, opening hours, holidays, and social links (`PRD.md` 5 S07, 12).
- [ ] Provide real product catalogue: confirmed categories beyond cookies/brownies/bread, product names, real photos, verified descriptions, INR prices, weights/units, variants, stock policy, ingredients, allergens, and shelf life (`PRD.md` 1.3, 2.1, 12).
- [ ] Confirm authentic baking-process narrative for `S04` / `/our-story` and real storefront/interior photos for `S07` / `/visit`.
- [ ] Supply reviewed legal policies: Privacy Policy, Terms & Conditions, Delivery Policy, Cancellation & Refund Policy (`F19`).

### D. Operations, Credentials & Infrastructure (Mandatory Before Stages 7–11)
- [ ] Confirm `Supabase` project setup (Database, Auth, Storage) and customer sign-in method (`F07` — e.g., email OTP, magic link, or passwordless/password) plus staff role scope (`PRD.md` 2.4).
- [ ] Provide delivery rules: serviceable PIN codes/zones, delivery fees, minimum order, pickup instructions, production lead times, order cutoffs, slot durations/capacities, reservation expiry, and tax/GST rules (`PRD.md` 2.3, 12).
- [ ] Provide offline payment eligibility rules (COD / pay-at-pickup) and coupon/offer rules (`F11`, `F16`).
- [ ] Provide custom baking rules: enquiry form fields, attachment support/limits, advance payment %, quote expiry, and refund rules (`F12`).
- [ ] Provide `Razorpay` merchant sandbox/live credentials and webhook secret; confirm `Resend` email sender domain and whether `Sentry` error monitoring is approved (`PRD.md` 8.1, 12).
- [ ] Confirm `Vercel` (or hosting provider) project, custom domain, browser support matrix, and launch approval (`PRD.md` 12).
