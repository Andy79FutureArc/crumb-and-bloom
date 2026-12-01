# Crumb & Bloom — Development Progress Tracker (`PROGRESS.md`)

**Project:** `bakery_cinematic` — Crumb & Bloom Bakery  
**Plan Reference:** `PLAN.md` | **Primary Spec:** `PRD.md` (`DESIGN.md` missing from repository; 8 reference mockups saved in `design/references/`)  
**Overall Release Status:** Stage 7 Paused — S01 Hero fixed; S02–S08 animations audited, 2 bugs fixed (browser-measured); real-device checks pending

---

## Stage Summary

| Stage | Name | PRD Mapping | Status |
| :--- | :--- | :--- | :--- |
| Stage 1 | Project Foundation, Baseline Audit & Design System | PRD Stages 0–1 | Code Complete — Browser Verification Pending |
| Stage 2 | Asset Preparation & Media Pipeline | PRD Stage 2 | Complete (Release A Prototype — Approved) |
| Stage 3 | S01 Hero — Cinematic Scroll Sequence | PRD Stage 3 | IMPLEMENTED — Browser-measured (automated); real-device + reduced-motion checks pending |
| Stage 4 | S02 Explore Our Kitchen & S03 Bestsellers | PRD Stage 4 | Code Complete — Browser Verification Pending (Approved to Proceed) |
| Stage 5 | S04 Baking Journey & S05 Custom Orders | PRD Stage 5 | Code Complete — Browser Verification Pending (Approved to Proceed) |
| Stage 6 | S06 Seasonal Specials, S07 Visit Our Bakery & S08 Footer *(Release A Gate)* | PRD Stage 6 | Code Complete — Release A Review & Browser Verification Pending |
| Stage 7 | Backend Setup, Auth & Public Catalogue | PRD Stage 7 | Paused (Awaiting S01 Hero Visual Approval) |
| Stage 8 | Commerce Flow — Cart, Fulfilment, Slots, Coupons & Payments | PRD Stage 8 | Not Started |
| Stage 9 | Admin Dashboard & Custom Order Workflow | PRD Stage 9 | Not Started |
| Stage 10 | End-to-End QA, Accessibility, Performance & Security Testing | PRD Stage 10 | Not Started |
| Stage 11 | Staging/Production Deployment & Launch Readiness *(Release B Gate)* | PRD Stage 11 | Not Started |

---

## Stage 1: Project Foundation, Baseline Audit & Design System
- **Stage status:** Code Complete — Browser Verification Pending
- **Completed tasks:**
  - Audited repository baseline (`npx tsc --noEmit`, `npm run lint`), verified `public/frames/` (`343` desktop + `343` mobile WebP frames) untouched, and saved all 8 attached mockups to `design/references/01-hero.jpg` through `08-footer.jpg`.
  - Centralised brand metadata, colour palette constants, navigation items, store `[PLACEHOLDER]` contact data, copy, and illustrative product/section structures in `lib/constants.ts`.
  - Configured Crumb & Bloom design tokens (`#B96550`, `#E8B6AD`, `#FFF5E8`, `#43271E`, `#D5A15D`, `#FFFDF9`), `Manrope` + `Fraunces` (`[TBD]` Recoleta fallback) typography, liquid-glass classes (`.glass-panel-blur` restricted to `<= 4` visible panels per viewport, `.glass-panel-lite`, `.glass-panel-cream`), temporary studio CSS gradient backgrounds, and `prefers-reduced-motion` rules in `app/globals.css` and `app/layout.tsx`.
  - Configured `GSAP` (`ScrollTrigger`, `@gsap/react`) and `Lenis` on a unified ticker clock in `lib/gsap.ts` and `components/providers/SmoothScrollProvider.tsx` without section-specific animations, disabling smooth-scroll hijacking when `prefers-reduced-motion: reduce` is active.
  - Built responsive floating liquid-glass `Navbar` (with `<Suspense>` wrapper around `usePathname()` for Next.js 16 `cacheComponents: true`), accessible `MobileMenu` drawer (focus trap, Escape close, `>= 44px` tap targets), and reusable UI primitives (`BrandMark`, `Button`, `GlassCard`, `BakeryIcons`, `PrototypeStubPage`).
  - Implemented all 8 homepage section layouts (`HeroSection`, `KitchenSection`, `BestsellersSection`, `JourneySection`, `CustomOrdersSection`, `SeasonalSection`, `VisitSection`, `Footer`) plus Stage 1 prototype route stubs (`/shop`, `/shop/[slug]`, `/custom-orders`, `/our-story`, `/visit`, `/cart`, `/login`, `/policies/[slug]`).
- **Files created or modified:**
  - Created: `design/references/01-hero.jpg` .. `design/references/08-footer.jpg`
  - Created: `lib/constants.ts`, `lib/gsap.ts`
  - Created: `components/providers/SmoothScrollProvider.tsx`
  - Created: `components/ui/BrandMark.tsx`, `components/ui/Button.tsx`, `components/ui/GlassCard.tsx`, `components/ui/BakeryIcons.tsx`
  - Created: `components/layout/Navbar.tsx`, `components/layout/MobileMenu.tsx`, `components/layout/Footer.tsx`, `components/layout/PrototypeStubPage.tsx`
  - Created: `components/sections/HeroSection.tsx`, `components/sections/KitchenSection.tsx`, `components/sections/BestsellersSection.tsx`, `components/sections/JourneySection.tsx`, `components/sections/CustomOrdersSection.tsx`, `components/sections/SeasonalSection.tsx`, `components/sections/VisitSection.tsx`
  - Created: `app/shop/page.tsx`, `app/shop/[slug]/page.tsx`, `app/custom-orders/page.tsx`, `app/our-story/page.tsx`, `app/visit/page.tsx`, `app/cart/page.tsx`, `app/login/page.tsx`, `app/policies/[slug]/page.tsx`
  - Modified: `app/globals.css`, `app/layout.tsx`, `app/page.tsx`, `PROGRESS.md`
- **Tests and verification results:**
  - `npx tsc --noEmit`: Passed (exit code `0`) after final edit.
  - `npm run lint`: Passed (exit code `0`) after final edit.
  - `npm run build` (run with network access outside sandbox for `next/font/google` font download): Passed (exit code `0`; `12/12` static/partial-prerender routes compiled cleanly).
  - `npm run start -- --port 3001`: Server booted cleanly (`Ready in 55ms`), then stopped after browser tool failure.
  - Browser verification (`browser` subagent via `chrome_devtools` MCP): **Blocked / Not Verified** — Chrome remote debugging unavailable (`ENOENT` on `/Users/andy/Library/Application Support/Google/Chrome/DevToolsActivePort`). Desktop (`1440x900`), tablet (`768x1024`), and mobile (`390x844`) rendered layouts remain unverified in a live browser.
- **Issues encountered:**
  - `DESIGN.md` is still missing from the project root.
  - Next.js 16 `cacheComponents: true` failed initial prerender on `/policies/[slug]` due to `usePathname()` inside `Navbar.tsx` outside `<Suspense>`; fixed by wrapping `NavbarWithPathname` in `<Suspense>` with a static shell fallback.
  - Initial sandboxed `npm run build` failed fetching `Fraunces` and `Manrope` from `fonts.googleapis.com`; succeeded when run with network access outside the sandbox.
  - Automated browser check failed because Chrome DevTools remote debugging was not enabled/running.
- **Assumptions or uncertainties:**
  - `Fraunces` is used as a `[TBD]` open-source Recoleta-style serif fallback pending `Recoleta` licensing confirmation (`PRD.md` 3.1).
  - Unused 3D dependencies (`three`, `@types/three`, `@react-three/fiber`, `@react-three/drei`) in `package.json` were left untouched pending user decision.
  - Footer newsletter bar from `08-footer.jpg` is represented as a non-collecting `[TBD — Pending Approval]` status pill (`PRD.md` 3.3, 4.3).
  - Unverified mockup prices (`₹149`), `Bestseller` sales badge, `Cozy Café` claim, address, hours, phone, and illustrative categories/items are marked `[PLACEHOLDER]` / `[TBD]` (`PRD.md` 5, 12).
  - Beyond Stage 1 stub routes listed in `PLAN.md`, `app/shop/[slug]/page.tsx` and `app/login/page.tsx` were also added as clean prototype stubs so all `Navbar` (`Account` icon) and `BestsellersSection` product links resolve without 404s.
- **Pending tasks:**
  - Enable Chrome remote debugging (or manually verify in browser across `1440x900`, `768x1024`, and `390x844`) and confirm zero visual/overflow issues.
  - Obtain user approval to proceed to **Stage 2**.

---

## Stage 2: Asset Preparation & Media Pipeline
- **Stage status:** Complete (Release A Prototype) — Hero QA Sign-Off Pending
- **Completed tasks:**
  - Audited `public/frames/desktop/` (`343` WebP frames, `1920x1080`, `24 fps`, `14.291667s`, `36,921,088` B) and `public/frames/mobile/` (`343` WebP frames, `1280x720`, `24 fps`, `14.291667s`, `14,732,528` B) using Python + `ffprobe`; confirmed `0` missing files and exact disk byte parity with `manifest.json`.
  - Spot-checked frames (`0001`, `0051`, `0103`, `0172`, `0206`, `0250`, `0295`, `0343`) and documented Hero QA findings in `ASSET_INVENTORY.md`.
  - Created `public/images/hero/poster.webp` (`115.6` KB) and `public/images/hero/poster-mobile.webp` (`44.7` KB) from `frame-0001.webp` without modifying `public/frames/`.
  - Created vector brand mark `public/brand/logo.svg`.
  - Generated and optimized via `cwebp` illustrative Release A prototype WebP assets across `public/images/kitchen/`, `public/images/bestsellers/`, `public/images/baking-journey/`, `public/images/custom-orders/`, `public/images/seasonal/`, and `public/images/visit/`, verifying zero baked-in text, UI, or watermarks in all generated images.
  - Created typed manifest loader `lib/assets/manifest.ts`, validation script `scripts/validate-assets.mjs`, and `ASSET_INVENTORY.md`.
- **Files created or modified:**
  - Created: `ASSET_INVENTORY.md`, `lib/assets/manifest.ts`, `scripts/validate-assets.mjs`, `public/brand/logo.svg`
  - Created: `public/images/hero/poster.webp`, `public/images/hero/poster-mobile.webp`
  - Created: `public/images/kitchen/{cookies,brownies,bread}.webp`
  - Created: `public/images/bestsellers/{chocolate-chip-cookie,fudge-brownie,artisan-bread}.webp`
  - Created: `public/images/baking-journey/{01-ingredients,02-kneading,03-baking,04-freshly-baked}.webp`
  - Created: `public/images/custom-orders/celebration-cake.webp`
  - Created: `public/images/seasonal/{strawberry-cream-cake,chocolate-delights,pistachio-croissant,blueberry-cheesecake}.webp`
  - Created: `public/images/visit/storefront-concept.webp`
  - Modified: `PROGRESS.md`
- **Tests and verification results:**
  - `node scripts/validate-assets.mjs`: Passed (exit code `0`; validated all `686` frames + `19` runtime assets).
  - `npx tsc --noEmit`: Passed (exit code `0`).
  - `npm run lint`: Passed (exit code `0`).
  - `npm run build`: Passed (exit code `0`, `12/12` routes; run outside sandbox due to Turbopack child-process spawning).
- **Issues encountered:**
  - `public/frames/` retains `"Veo"` watermark, non-monotonic mid-sequence motion (`0172`–`0343`), submerged final pose (`0343` vs `PRD.md` `K07`), and `1280x720` (16:9) mobile sizing (`~14.05` MiB). Source `assets-source/` (`K01`–`K07`, clips `01`–`06`, `final-animation.mp4`) is absent.
  - Image generation for two unconfirmed extra side-card variants (`Croissant` and `Chocolate Cake Slice` for `S03` / `S02`) hit `RESOURCE_EXHAUSTED` (HTTP `429`) and was not generated.
- **Assumptions or uncertainties:**
  - All `public/images/*` photographs are **illustrative Release A prototype assets** and must be replaced with real bakery photography (and real storefront photo for `S07`) before Stage 7 / Release B.
  - `public/brand/logo.svg` uses serif/sans SVG text pending final approved brand vector artwork and `Recoleta` licensing.
  - Independent alpha cutouts (`S02` floating crumbs/ribbons, `S05` floral props, `S08` decorative props) are not yet supplied.
- **Pending tasks:**
  - User decision on Hero QA gate: approve existing `public/frames/` for **Release A prototype** (and Stage 3) OR provide watermark-free source video/frames.
  - Confirm Stage 2 approval to proceed to **Stage 3 (S01 Hero — Cinematic Scroll Sequence)**.

---

## Stage 3: S01 Hero — Cinematic Scroll Sequence
- **Stage status:** Fix Applied — Visual Verification Pending
- **Root causes diagnosed:**
  1. **Pinning & CSS layout conflict (`HeroSection.tsx`, `app/layout.tsx`):** `HeroSection` previously used `trigger: sectionRef.current` with child `pin: stageRef.current` and relative `end: "+=300%"` inside `<section className="overflow-x-clip">` and `<html className="h-full">`. Wrapping a child element in `.pin-spacer` inside `trigger` alters `trigger`'s measured height across `ScrollTrigger.refresh()`, `min-h-[100svh]` could exceed one viewport on shorter screens, and GSAP DOM reparenting conflicted with React lifecycle/StrictMode cleanup.
  2. **Competing progress tween & double-smoothing (`HeroSection.tsx`, `SmoothScrollProvider.tsx`):** `gsap.to(progressRef, { current: 1, scrollTrigger: { scrub: 0.35, onUpdate: (self) => { progressRef.current = self.progress; } } })` caused the lagged tween (`scrub: 0.35`) to fight `self.progress` while double-smoothing on top of `Lenis` (`duration: 1.15`). Additionally, `SmoothScrollProvider` mounted `Lenis` after child `useGSAP` hooks without calling `ScrollTrigger.sort()` / `ScrollTrigger.refresh()`.
  3. **Frame queue `abort()` thrashing & `<picture>` sizing (`ScrollSequence.tsx`):** `buildDesiredWindow` aborted every in-flight fetch outside `center +/- 16` on every scroll tick, dropping nearly-completed frames during active scrolling, and lacked pinned timeline anchors for fast forward/reverse scrubbing; `<picture>` also lacked `block h-full w-full` sizing under the canvas.
- **Completed fixes:**
  - `app/layout.tsx`: changed `<html className="... h-full">` to `min-h-full` so root box height does not constrain `sticky` / scroll calculations.
  - `components/providers/SmoothScrollProvider.tsx`: synced `Lenis` + `gsap.ticker` cleanly and added `requestAnimationFrame` + `document.fonts.ready` `ScrollTrigger.sort()` / `ScrollTrigger.refresh()` after `Lenis` binds `ScrollTrigger.update`.
  - `components/sections/HeroSection.tsx`: replaced child GSAP `pin` + competing `gsap.to(progressRef)` with explicit scroll-runway `<section>` (`h-[240svh] md:h-[400svh]`, `shrink-0`, no `overflow` on sticky ancestor), native compositor `sticky top-0 h-[100svh] min-h-[540px]` stage, and `ScrollTrigger.create({ trigger: section, start: "top top", end: "bottom bottom", scrub: true, invalidateOnRefresh: true })` driving `syncFromProgress` 1:1 in forward and reverse.
  - `components/motion/ScrollSequence.tsx`: added `block h-full w-full` to `<picture>`, implemented dual-tier cache (`~20` pinned evenly spaced anchor frames that never evict + rolling LRU `44` desktop / `30` mobile `ImageBitmap`s with `.close()` eviction), widened scrub neighborhood (`+/- 18`), restricted `abort()` to frames `> 48` away from center and not anchors, and bound `orientationchange` resize redraws.
- **Files created or modified:**
  - Created (Stage 3): `components/motion/ScrollSequence.tsx`
  - Modified: `components/sections/HeroSection.tsx`, `components/motion/ScrollSequence.tsx`, `components/providers/SmoothScrollProvider.tsx`, `app/layout.tsx`, `PROGRESS.md`
- **Tests and verification results:**
  - `npx tsc --noEmit`: Passed (exit code `0`) after final edit.
  - `npm run lint`: Passed (exit code `0`, `0` warnings) after final edit.
  - `node scripts/validate-assets.mjs`: Passed (exit code `0`; `686` frames + `19` runtime assets).
  - `npm run build`: Passed (exit code `0`; `12/12` routes compiled outside sandbox).
  - `npm run start -- --port 3001`: Booted cleanly (`Ready in 50ms`), then stopped after automated browser check could not connect.
  - Automated browser verification (`browser` subagent via `chrome_devtools` MCP): **Unavailable / Pending** (`ENOENT` on `/Users/andy/Library/Application Support/Google/Chrome/DevToolsActivePort`).
- **Remaining issues / pending checks:**
  - Visual browser verification of first frame (`frame-0001.webp`), intermediate frames, final frame (`frame-0343.webp`), reverse playback, sticky pin/release into `S02`, `390px` mobile framing, and `prefers-reduced-motion` remains pending manual browser inspection.
  - Stage 7 and all backend development remain paused until user visually approves Section 01.

### Stage 3 — Independent Audit & Fix (2026-12-01, Claude Code)
- **Status:** IMPLEMENTED — browser-measured with automated scroll drivers in the Claude in-app browser (dev server). Not yet checked on real phones or with `prefers-reduced-motion`.
- **Runtime evidence before fix (original `ScrollSequence.tsx`, 390x844, instrumented `drawImage`):** the sticky pin and section release were already correct (stage top stays `0` until `section height - viewport`, then S02 follows directly). The real failure was the frame loader. On a 3 s forward scrub the shown frame trailed the scroll target by **avg 161 / max 285 frames**; 1.2 s reverse **avg 172 / max 327**. Frames >18 ahead were never requested until scroll reached them, so playback froze on stale frames and then jumped. 734 frame fetches for a 343-frame sequence (evicted frames refetched).
- **Root causes (confirmed):**
  1. *Critical — reactive-only loading:* fetch window was `target ± 18` plus ~21 anchors, refetched after LRU eviction; no progressive prefetch of the full sequence.
  2. *Critical — unbounded-in-practice decoded memory:* up to ~21 anchor + 44 rolling decoded `ImageBitmap`s on desktop (≈65 × 8.3 MB ≈ 540 MB at 1920x1080) and 21 + 30 on mobile (≈51 × 3.7 MB ≈ 188 MB). Arithmetic from manifest dimensions — not profiled.
  3. *Medium — blank-canvas risk:* canvas was resized (which clears it) before checking a frame was available.
  4. *Low — in-flight race:* aborted requests' `finally` deleted a newer request's `inFlight` entry for the same index.
- **Previous diagnosis notes:** the sticky/ScrollTrigger rewrite (native `sticky` + `ScrollTrigger.create` progress, Lenis on `gsap.ticker`) works and was kept unchanged. The earlier "abort thrashing" fix only shrank the symptom; anchors + a wider window still left most of the sequence unloaded during scrubbing.
- **Fix applied (`components/motion/ScrollSequence.tsx` only):** compressed frame bytes are fetched progressively for the whole sequence (nearest-to-target first, 6 concurrent desktop / 4 mobile) and kept as `Blob`s (bounded by `manifest.totalBytes`: 36.9 MB desktop / 14.7 MB mobile); only a small LRU of decoded `ImageBitmap`s is held (12 desktop ≈ 100 MB, 10 mobile ≈ 37 MB, + ≤4 in-flight decodes), decoding the target plus 3 frames ahead in scroll direction. Fallback draws the nearest decoded frame already scrolled past, and never steps backwards against the scroll direction. Canvas is only resized when a frame is ready to paint. Variant selection, manifest loader, focal crop, DPR caps, poster and overlay markup unchanged. Removed the unused `HTMLImageElement` fallback (`createImageBitmap(blob)` is supported in all target browsers).
- **Results after fix (same instrumentation):**
  - rAF-driven (unthrottled): 390x844 3 s fwd/rev avg lag **0.8 / 0.8** (max 1 / 5); 1.2 s **2 / 2**; 0.6 s **5 / 5**. 1440x900 3 s **0.8 / 0.8** (max 1); 1.2 s fwd **3.6**, rev **3.8**; 0.6 s **~11**. Frame fetches: 349 total (no refetching).
  - Real mouse-wheel through Lenis (1440x900): settled frame exactly matches scroll position (342 at hero end, 172 at midpoint on reverse).
  - After the no-backward-step edit (browser pane was rAF-throttled by the host, so driven with MessageChannel-paced synthetic scroll events): 390x844, 768x1024, 1440x900 all **avg lag 0–0.1, max ≤5, 0 wrong-way steps**, first/last frames exact (0 / 342). No console errors.
  - `npx tsc --noEmit` PASS · `npm run lint` PASS · `node scripts/validate-assets.mjs` PASS · `npm run build` PASS (12/12 routes).
- **Not run / open:** `prefers-reduced-motion` (NOT RUN — the browser tool cannot emulate it; code path unchanged: canvas not rendered, poster only). Real iOS/Android devices, throttled network and memory profiling (NOT RUN). Frame-rate claims above are lag measurements, not FPS.
- **Open findings for approval (not changed):** at the final frames on 390 px the copy overlaps the cookie and the description is hard to read (scrim/copy fade decision); mobile frames are 1280x720 landscape cropped to portrait, so the visible slice is upscaled ~1.76× (softness; only fixable with new mobile frames); `three`, `@react-three/*` deps unused; `.claude/launch.json` added for the dev preview.

---

## Stage 4: S02 Explore Our Kitchen & S03 Bestsellers
- **Stage status:** Code Complete — Browser Verification Pending
- **Completed tasks:**
  - Registered `Draggable` alongside `ScrollTrigger` and `useGSAP` in `lib/gsap.ts`.
  - Created temporary Release A prototype catalogue `lib/data/mockCatalogue.ts` linking `KITCHEN_CATEGORIES` and `FEATURED_PRODUCTS` to Stage 2 illustrative WebP assets with `[PLACEHOLDER]` / `[TBD]` flags preserved.
  - Built reusable `components/motion/ParallaxLayer.tsx` (ScrollTrigger scrubbed vertical/horizontal depth transforms on `>= 768px`, disabled automatically on mobile and `prefers-reduced-motion`).
  - Updated `components/sections/KitchenSection.tsx` (`S02`): multi-layer depth parallax across background glow, category cards (`Brownies`, featured `Cookies` with `.glass-panel-blur`, `Bread`, plus `[PLACEHOLDER]` `Cakes` & `Pastries` with `.glass-panel-lite`), and foreground accents using `next/image`.
  - Built reusable `components/motion/CoverflowCarousel.tsx` (GSAP `Draggable` proxy with `allowNativeTouchScrolling: true`, circular 5-card CSS 3D perspective depth/rotateY/scale, click-on-side-card selection, Prev/Next buttons, accessible `tablist` dots, keyboard Left/Right navigation, `aria-live` announcement, and `180ms` drag-release click guard) + `components/ui/ProductCard.tsx` (`Add to Cart` prototype feedback, `Editorial Pick [PLACEHOLDER]` badge, `[PLACEHOLDER]` prices).
  - Wired `components/sections/BestsellersSection.tsx` (`S03`) to `CoverflowCarousel` and `PROTOTYPE_FEATURED_PRODUCTS`.
- **Files created or modified:**
  - Created: `lib/data/mockCatalogue.ts`, `components/motion/ParallaxLayer.tsx`, `components/motion/CoverflowCarousel.tsx`, `components/ui/ProductCard.tsx`
  - Modified: `lib/gsap.ts`, `components/sections/KitchenSection.tsx`, `components/sections/BestsellersSection.tsx`, `PROGRESS.md`
- **Tests and verification results:**
  - `npx tsc --noEmit`: Passed (exit code `0`) after final edit.
  - `npm run lint`: Passed (exit code `0`, `0` warnings) after final edit.
  - `node scripts/validate-assets.mjs`: Passed (exit code `0`).
  - `npm run build`: Passed (exit code `0`, `12/12` routes compiled outside sandbox).
  - Browser verification: **Not Executed** — Chrome DevTools remote debugging remained disabled on host from Stage 1/3 (`DevToolsActivePort` missing). Live scroll parallax speeds, Draggable swipe vs. vertical mobile scroll, accidental-click guard, and `prefers-reduced-motion` coverflow behavior await live browser testing.
- **Issues encountered:**
  - Initial `KitchenSection.tsx` and `ProductCard.tsx` `<img>` tags triggered `@next/next/no-img-element` ESLint warnings; replaced with `next/image` `<Image />` and verified `0` warnings.
- **Assumptions or uncertainties:**
  - Unconfirmed categories (`Cakes`, `Pastries` in `S02`; `Croissant`, `Chocolate Cake` in `S03`) reuse `pistachio-croissant.webp` and `strawberry-cream-cake.webp` as illustrative placeholders per `ASSET_INVENTORY.md` until catalogue confirmation.
- **Pending tasks:**
  - Visually verify `S02` parallax and `S03` 3D coverflow drag/keyboard/mobile touch behavior in browser.
  - Obtain user approval to proceed to **Stage 5 (S04 Baking Journey & S05 Custom Orders)**.

---

## Stage 5: S04 Baking Journey & S05 Custom Orders
- **Stage status:** Code Complete — Browser Verification Pending
- **Completed tasks:**
  - Built reusable `components/motion/HorizontalScroll.tsx`: single ScrollTrigger pin (`>= 1024px`) calculating exact `track.scrollWidth - viewport.clientWidth` travel distance dynamically with `invalidateOnRefresh: true`, live desktop `01`–`04` step badges and `scaleX` progress bar, contained horizontal snap-scroll track on mobile/tablet (`< 1024px`) with zero document overflow, and non-pinned 4-card grid under `prefers-reduced-motion: reduce`.
  - Updated `components/sections/JourneySection.tsx` (`S04`): wired `01-ingredients.webp` through `04-freshly-baked.webp` (`next/image`), golden timeline node indicators, and `Our Story` / `Scroll to Explore` controls.
  - Built reusable `components/motion/GlassTilt.tsx`: pointer-reactive 3D tilt (`gsap.quickTo` on `rotateX`/`rotateY` within subtle `5–7deg` bounds) and moving liquid-glass radial specular highlight on fine-pointer hover devices, resetting cleanly on `pointerleave` and disabled on touch/`prefers-reduced-motion`.
  - Updated `components/sections/CustomOrdersSection.tsx` (`S05`): wired `celebration-cake.webp` centerpiece and wrapped the 4 occasion tiles (`Birthday`, `Anniversary`, `Celebration`, `Corporate`) + right vertical category glass panel (`Cake Designs`, `Custom Cookies`, `Party Desserts`) in `GlassTilt`.
  - Built `components/sections/CustomEnquiryForm.tsx` and updated `app/custom-orders/page.tsx` with `<Suspense>` query prefill (`?occasion=` / `?category=`), client-side validation, Release A prototype confirmation preview, and WhatsApp `[PLACEHOLDER]` route.
- **Files created or modified:**
  - Created: `components/motion/HorizontalScroll.tsx`, `components/motion/GlassTilt.tsx`, `components/sections/CustomEnquiryForm.tsx`
  - Modified: `components/sections/JourneySection.tsx`, `components/sections/CustomOrdersSection.tsx`, `app/custom-orders/page.tsx`, `PROGRESS.md`
- **Tests and verification results:**
  - `npx tsc --noEmit`: Passed (exit code `0`) after final edit.
  - `npm run lint`: Passed (exit code `0`, `0` warnings) after final edit.
  - `node scripts/validate-assets.mjs`: Passed (exit code `0`).
  - `npm run build`: Passed (exit code `0`, `12/12` routes compiled outside sandbox).
  - Browser verification: **Not Executed** — Chrome DevTools remote debugging remained unavailable on host. Live `S04` horizontal pin entry/release, window resize recalculation, `S05` pointer tilt smoothing, mobile snap scrolling, and `/custom-orders` query prefill await live browser inspection.
- **Issues encountered:** None during compilation/build.
- **Assumptions or uncertainties:**
  - Verified authentic baking process copy and final custom-order fields, advance %, and attachment support remain `[TBD]` (`PRD.md` 5, 12).
- **Pending tasks:**
  - Visually verify `S04` horizontal scroll pin/release and `S05` cursor tilt + `/custom-orders` form in browser.
  - Obtain user approval to proceed to **Stage 6 (S06 Seasonal Specials, S07 Visit Our Bakery & S08 Footer — Release A Gate)**.

---

## Stage 6: S06 Seasonal Specials, S07 Visit Our Bakery & S08 Footer *(Release A Gate)*
- **Stage status:** Code Complete — Release A Review & Browser Verification Pending
- **Completed tasks:**
  - Built reusable `components/motion/MaskReveal.tsx` (`clip-path` inset and arched doorway reveals via ScrollTrigger with `CSS.supports` and `prefers-reduced-motion` static fallbacks).
  - Updated `components/sections/SeasonalSection.tsx` (`S06`): wired true CSS Grid asymmetric bento layout with all 4 Stage 2 WebP seasonal images (`strawberry-cream-cake.webp`, `chocolate-delights.webp`, `pistachio-croissant.webp`, `blueberry-cheesecake.webp`), staggered `MaskReveal` entry, hover image zoom without grid jump, and `[PLACEHOLDER]` indicators.
  - Updated `components/sections/VisitSection.tsx` (`S07`): wired `storefront-concept.webp` inside an arched `MaskReveal shape="arch"` frame explicitly tagged as an illustrative concept pending real storefront photography, keeping text, highlight cards, `Plan Your Visit`, and WhatsApp `[PLACEHOLDER]` CTAs accessible immediately.
  - Built `components/motion/KineticText.tsx` and updated `components/layout/Footer.tsx` (`S08`): wired GSAP oversized `Crumb & Bloom` wordmark reveal plus a pauseable tagline marquee (`Pause`/`Play` toggle, stopped automatically under `prefers-reduced-motion: reduce`), keeping navigation, policy, contact links, and the non-collecting `Stay in Touch` status pill stationary.
  - Built `components/cart/CartContext.tsx` (`localStorage`-persisted client state via `useSyncExternalStore`) and `components/cart/CartDrawer.tsx` (accessible slide-over dialog with Escape close, quantity controls, item removal, and Release A notice), and wired them into `app/layout.tsx`, `Navbar.tsx`, `MobileMenu.tsx`, `ProductCard.tsx`, and `app/cart/page.tsx`.
- **Files created or modified:**
  - Created: `components/motion/MaskReveal.tsx`, `components/motion/KineticText.tsx`, `components/cart/CartContext.tsx`, `components/cart/CartDrawer.tsx`
  - Modified: `components/sections/SeasonalSection.tsx`, `components/sections/VisitSection.tsx`, `components/layout/Footer.tsx`, `components/layout/Navbar.tsx`, `components/layout/MobileMenu.tsx`, `components/ui/ProductCard.tsx`, `app/layout.tsx`, `app/cart/page.tsx`, `PROGRESS.md`
- **Tests and verification results:**
  - `npx tsc --noEmit`: Passed (exit code `0`) after final edit.
  - `npm run lint`: Passed (exit code `0`, `0` warnings) after final edit.
  - `node scripts/validate-assets.mjs`: Passed (exit code `0`).
  - `npm run build`: Passed (exit code `0`, `12/12` routes compiled outside sandbox).
  - Browser verification: **Not Executed** — Chrome DevTools remote debugging remained disabled on host. Full `S01`–`S08` scroll walkthrough, `S06` hover zoom, `S07` arch reveal, `S08` marquee Pause/Play, `CartDrawer` persistence across reloads, and `390px` mobile layout await live browser testing.
- **Issues encountered:** None during compilation/build.
- **Assumptions or uncertainties:**
  - Release A visual prototype is complete in code, using `[PLACEHOLDER]` prices/copy and illustrative imagery.
  - Before starting **Stage 7 (Release B)**, Supabase credentials/schema decisions, customer auth method, verified product catalogue/prices, real bakery photography/address/hours/WhatsApp, and policy copy (`PLAN.md` Section 4 C–D) are required.
- **Pending tasks:**
  - Perform full Release A desktop (`1440x900`), tablet (`768x1024`), and mobile (`390x844`) browser review + `prefers-reduced-motion` check.
  - Obtain Release A sign-off and backend/content inputs before starting **Stage 7 (Backend Setup, Auth & Public Catalogue)**.

---

## Stage 7: Backend Setup, Auth & Public Catalogue
- **Stage status:** Not Started
- **Completed tasks:** None yet.
- **Files created or modified:** None yet.
- **Tests and verification results:** Not run yet.
- **Issues encountered:** None yet.
- **Assumptions or uncertainties:** Supabase setup, auth method, verified catalogue, real store details, and legal policies remain `[TBD]`.
- **Pending tasks:**
  - Provision Supabase schema, RLS policies, and auth guards.
  - Wire `/shop`, `/shop/[slug]`, `/our-story`, `/visit`, `/login`, `/account/*`, and `/policies/*` to live verified data.

---

## Stage 8: Commerce Flow — Cart, Fulfilment, Slots, Coupons & Payments
- **Stage status:** Not Started
- **Completed tasks:** None yet.
- **Files created or modified:** None yet.
- **Tests and verification results:** Not run yet.
- **Issues encountered:** None yet.
- **Assumptions or uncertainties:** Delivery zones/charges, cutoffs, capacity rules, tax/GST, COD eligibility, coupons, Razorpay credentials, and Resend setup remain `[TBD]`.
- **Pending tasks:**
  - Build server-validated `/cart`, `/checkout`, atomic capacity reservations, Razorpay + idempotent webhook, offline COD/pickup flow, and secure `/order/confirmation`.

---

## Stage 9: Admin Dashboard & Custom Order Workflow
- **Stage status:** Not Started
- **Completed tasks:** None yet.
- **Files created or modified:** None yet.
- **Tests and verification results:** Not run yet.
- **Issues encountered:** None yet.
- **Assumptions or uncertainties:** Staff permission scope, advance %, quote expiry, attachment rules, and order transitions remain `[TBD]`.
- **Pending tasks:**
  - Build protected `/admin/*` management modules with audit logging and complete custom order quotation + advance payment flow.

---

## Stage 10: End-to-End QA, Accessibility, Performance & Security Testing
- **Stage status:** Not Started
- **Completed tasks:** None yet.
- **Files created or modified:** None yet.
- **Tests and verification results:** Not run yet.
- **Issues encountered:** None yet.
- **Assumptions or uncertainties:** Browser support matrix and numerical KPI baselines remain `[TBD]`.
- **Pending tasks:**
  - Run Playwright E2E, failure-path, concurrency, security/RBAC, accessibility (`WCAG 2.2 AA`), and Core Web Vitals checks; remove all public `[PLACEHOLDER]` text.

---

## Stage 11: Staging/Production Deployment & Launch Readiness *(Release B Gate)*
- **Stage status:** Not Started
- **Completed tasks:** None yet.
- **Files created or modified:** None yet.
- **Tests and verification results:** Not run yet.
- **Issues encountered:** None yet.
- **Assumptions or uncertainties:** Hosting project, custom domain, live Razorpay KYC/keys, backup schedule, and Sentry approval remain `[TBD]`.
- **Pending tasks:**
  - Deploy staging/production environments, verify live webhooks/backups/smoke tests, and obtain owner launch sign-off.

### Stage 3 — Hero Partial Pin (2026-12-01, Claude Code)
- **Finding:** the Hero was a 400svh (desktop) / 240svh (mobile) runway with a `sticky` stage and a ScrollTrigger `start: "top top" → end: "bottom bottom"`, so the stage stayed pinned for 300svh / 140svh — the whole sequence — before S02 could appear.
- **Change (`components/sections/HeroSection.tsx` only):** runway reduced to `h-[170svh]` desktop / `h-[140svh]` mobile (sticky hold 70svh / 40svh), and ScrollTrigger `end` changed to `"bottom 30%"`, so frames keep scrubbing after the stage releases and the last frame lands while S02 fills ~70% of the viewport. `ScrollSequence`, frames, Lenis and design unchanged.
- **Browser results (dev server, in-app browser):** 1024x768 — stage held at top 0 until y=538, then rose 1:1 with scroll; progress 0.50 at release, 1.00 at y≈1075 (Kitchen top ≈230px); reverse matched. 390x844 — hold until y=338, progress 0.65 at y=600 (Kitchen top 582), 1.00 by y≈920; reverse matched; no horizontal overflow. Total hero scroll distance cut from 3072px→1306px (1024x768) and 2026px→1182px (390x844).
- **Checks:** `tsc` PASS · `lint` PASS · `validate-assets` PASS · `build` PASS.
- **Not run:** real devices, `prefers-reduced-motion` (path unchanged: `min-h-[100svh]`, poster only).

### Stages 4–6 — Independent Animation Audit, S02–S08 (2026-12-01, Claude Code)
- **Method:** dev server in the Claude in-app browser at 1440x900, 768x1024, 390x844; DOM/computed-style sampling during programmatic scroll; synthetic pointer events for drag/tilt; dev-server log review.
- **Working as built (browser-observed):** S02 Kitchen parallax (8 layers scrub smoothly both ways, active ≥768px, off at 390px); S03 coverflow drag (left drag advanced Cookie → Cake), buttons and dots; S04 Journey pin (fixed during pin, released after, reversible; removed below 1024px, mobile swipe track reaches last card); S06 Seasonal + S07 Visit mask reveals (opacity 0.15/0.25 → 1, clip-path fully open); S08 footer wordmark reveal and marquee running. No horizontal page overflow at any tested width.
- **Bugs fixed:**
  1. *High — S05 GlassTilt never tilted* (`components/motion/GlassTilt.tsx`): `gsap.quickTo` used the alias names `rotateX`/`rotateY`; GSAP logged "rotateX not eligible for reset" and the transform stayed `perspective(900px)`. Changed to `rotationX`/`rotationY`. After: pointer at the top-right corner gives ~5.6° tilt, `pointerleave` returns to flat; warning no longer logged on fresh load.
  2. *Medium — S04 last Journey card clipped at pin end* (`components/motion/HorizontalScroll.tsx`): travel distance used `track.scrollWidth - viewport.clientWidth`, ignoring the viewport's 48px side padding, so the last card ended at x=1473 in a 1425px viewport. Distance now subtracts the padding. After: travel 515px, last card ends at 1377 (= right padding edge); reverse returns to x=0.
- **Open findings (not changed, need a decision):**
  - ~~*Medium:* S04 pinned panel taller than short desktop viewports~~ — **fixed, see below.**
  - *Low:* footer marquee tween runs forever even when off-screen (small CPU cost); S04 uses `scrub: 0.65` on top of Lenis smoothing (slight extra lag); MaskReveal reveals are one-shot (`once: true`), not reversible.
  - *Suspected, not verified:* MaskReveal leaves `clip-path` on after the reveal, which can stop `backdrop-filter` inside it from blurring content outside that tile. The current Seasonal glass panel sits over its own tile image, so no visible effect was found.
- **Checks:** `npx tsc --noEmit` PASS · `npm run lint` PASS · `node scripts/validate-assets.mjs` PASS · `npm run build` PASS (12/12).
- **Not run:** real touch devices (coverflow swipe vs page scroll, tilt off on touch), `prefers-reduced-motion` (browser tool can't emulate it), keyboard pass over carousel.

### S04 Journey — Pinned Panel Fit on Short Desktop Screens (2026-12-01, Claude Code)
- **Problem (measured):** at 1440x900 the pinned panel was 973px (80px top + 813px content + 80px bottom), so the divider and "Scroll to Explore" cue sat off-screen while pinned.
- **Change:** `components/motion/HorizontalScroll.tsx` keeps `lg:pt-20` (needed: the fixed navbar ends at 78px) and makes bottom padding `clamp(1rem, 100svh - 893px, 5rem)`. `components/sections/JourneySection.tsx` keeps card width 440px (so horizontal travel is preserved) and, at ≥1024px only, sets image height `clamp(120px, 100svh - 612px, 297px)` with `object-cover`. Phones/tablets unchanged (4:3 images).
- **Rejected along the way:** narrowing cards on short screens fit the panel but cut horizontal travel at 1366x768 from ~574px to 77px; shrinking top padding put the Journey header under the navbar.
- **Results (pinned, mid-travel):**
  - 1920x1080: identical to before (80/80 padding, 297px image, panel 1080).
  - 1440x900: panel 900, image 288px, header top 80 (navbar 78), cue bottom 884, travel 515, last card at padding edge 1377.
  - 1366x768: panel 768, image 156px, header 80, cue 752, travel 589, last card 1303.
  - 1280x720: panel 732 (12px of bottom padding off-screen), image 120px, header 80, cue 716 (visible), travel 675.
  - 390x844: no pin, image 4:3, no horizontal overflow. Reverse scroll returns track to x=0 at all sizes.
- **Checks:** `tsc` PASS · `lint` PASS · `validate-assets` PASS · `build` PASS (12/12).
- **Known:** below ~730px tall the panel still overflows slightly; at 1920 wide the 4 cards nearly fit, so horizontal travel is only ~35px (pre-existing).

### S04 Journey — Replaced Pinned Scroll Track with Infinite Marquee (2026-12-01, Claude Code)
- **Requested change:** swap the scroll-controlled pinned horizontal animation for a seamless, slow, infinite right-to-left card marquee; no pinning; hover/focus pause; touch support; Pause/Play control; reduced-motion support; card design unchanged.
- **Files:** created `components/motion/InfiniteMarquee.tsx`; modified `components/sections/JourneySection.tsx` (uses the marquee, header and "Scroll to Explore" cue kept, short-screen image-height override from the previous pinned-fit fix reverted to the original 4:3); created `DESIGN.md` (working notes, the approved original was never in the repo); updated `PRD.md` S04 requirements, section table, Stage 5 row and component list. `components/motion/HorizontalScroll.tsx` was unused afterwards and was deleted on user approval (no remaining references; tsc, lint, build PASS after deletion).
- **How it works:** three copies of the four cards in one track; GSAP tween moves the track by exactly one copy's width (measured as the distance between copy 1 and copy 2) with `repeat: -1`, `ease: "none"`, duration = width / 36 px/s. Rebuilds on resize, keeping progress. Copies 2–3 `aria-hidden` + `inert`.
- **Browser results (dev server, in-app browser):**
  - 1440x900: speed 36 px/s right to left; copy offset 1872 = loop distance (seamless), 2319px spare coverage at the wrap; real mouse hover paused (x unchanged for 2.5s), leaving resumed; keyboard focus on the track paused, blur resumed; Pause button paused (`aria-pressed=true`) and stayed paused through focus/blur, Play resumed; off-screen paused (0px in 2.5s), resumed on return; real mouse wheel over the cards scrolled the page 500px; no `.pin-spacer`; no horizontal overflow.
  - 390x844: speed 36 px/s; touch drag moved the track exactly with the finger (-150px), held = paused, release resumed; a 1600px drag crossed the seam with the jump equal to one copy width (visually continuous); `touch-action: pan-y`; Pause button 89x44; no horizontal overflow.
  - 768x1024: speed 36 px/s, copy offset 1520 exact, no pin, no overflow.
- **Checks:** `npx tsc --noEmit` PASS · `npm run lint` PASS · `node scripts/validate-assets.mjs` PASS · `npm run build` PASS (12/12).
- **Not run:** `prefers-reduced-motion` (browser tool can't emulate it; static-grid branch checked by code reading only), real iOS/Android touch, screen reader pass.
- **Note:** the earlier "S04 Journey — Pinned Panel Fit" entry above is superseded (no pin any more).

### Stationary Background / Scrolling Foreground Layers (2026-12-01, Claude Code)
- **Request:** backgrounds stay visually still while foreground content scrolls over them; no visual/design changes; keep sticky Hero and normal scrolling; stay compatible with future ScrollTrigger animations.
- **Analysis:** each home section (S02–S07 + footer) painted its own `.bg-stage-*` gradient on the `<section>`, so it scrolled with the content. The Hero background (poster + canvas frames + scrims inside `.bg-stage-hero`) sat inside the sticky stage, so it scrolled away after the sticky hold.
- **Changes:**
  - `app/globals.css`: new `.bg-fixed-layer` utility. The element gets `clip-path: inset(0)`; its `::before` is `position: fixed; inset: 0; z-index: -1; background: inherit`, so the element's existing background repaints in a viewport-fixed layer that only shows inside that element. No colours, gradients, blur or shadows added.
  - Added `bg-fixed-layer` to the section class lists in `KitchenSection`, `BestsellersSection`, `JourneySection`, `CustomOrdersSection`, `SeasonalSection`, `VisitSection`, `Footer`.
  - `components/motion/ScrollSequence.tsx`: Hero frame container `absolute inset-0` → `fixed inset-0`. `components/sections/HeroSection.tsx`: section gets `[clip-path:inset(0)]`. Frames still follow scroll progress; the sticky copy/CTA hold is unchanged.
- **Browser results (dev server, in-app browser):**
  - 1440x900: all 7 section `::before` layers `position: fixed`, `z-index: -1`, gradient identical to the section's own, no transformed/filtered ancestors. Hero layer stayed at top 0 (900 tall) at y = 0, 300, 630, 900, 1200, 1450 and back; canvas frame hashes changed with scroll and matched on the return trip; hero heading held during the sticky runway then scrolled away. Screenshots: content and glass cards scroll over the stationary backgrounds, navbar stays on top. Marquee still moves (72px/2s), coverflow drag still advances, hero "Explore Menu" anchor still navigates. No horizontal overflow.
  - 768x1024: Hero layer top 0 / 1024 tall at 6 positions forward and back; all section layers fixed; no overflow.
  - 390x844: Hero layer top 0 / 844 tall at 12 scroll positions (some while the user was scrolling the pane); all section layers fixed; no overflow.
  - `npx tsc --noEmit` PASS · `npm run lint` PASS · `node scripts/validate-assets.mjs` PASS · `npm run build` PASS (12/12).
- **Behaviour note:** because each background now spans the viewport rather than the section's full height, the visible part of each gradient is its viewport-sized version (colours unchanged).
- **For future ScrollTrigger work:** don't put `transform`, `filter`, `perspective`, `contain` or `will-change: transform` on a section with `bg-fixed-layer` (or on its ancestors): that re-anchors the fixed layer and it would scroll again. Pins inside these sections work (GSAP pins use `position: fixed` + pin-spacer); avoid `pinReparent`.
- **Not run / known:** Safari/iOS (fixed layers inside `clip-path` and URL-bar viewport resizing untested); real devices. Sub-pages (`/custom-orders`, `/cart`, stub pages) still use scrolling backgrounds (not in scope). Anchor offset issue noted here was fixed next (see below).

### Anchor Link Offset Fix (2026-12-01, Claude Code)
- **Cause (confirmed in `node_modules/lenis` and browser):** Lenis anchor scrolling (and native anchor scrolling) subtracts both the target's `scroll-margin-top` (88px on `section[id], footer[id]`) and the root `scroll-padding-top` (96px), so in-page links landed with the section top at 184px.
- **Change (`app/globals.css`):** removed the `section[id], footer[id] { scroll-margin-top: 5.5rem }` rule; kept `html { scroll-padding-top: 6rem }` as the single offset (it also keeps keyboard-focused elements clear of the fixed navbar), with a comment explaining why.
- **Browser results:** 1440x900, `#kitchen` / `#custom-orders` / `#footer` links land at 96 / 97 / 96 (navbar bottom 78; before: 184); deep link `/#visit` on load lands at 96. 390x844: all three at 96 (navbar bottom 74).
- **Checks:** `tsc` PASS · `lint` PASS · `build` PASS (12/12).
- **Note:** the dev server twice served a stale `globals.css` after edits while production builds ran alongside it; restarting `npm run dev` fixed it.
