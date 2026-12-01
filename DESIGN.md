# Crumb & Bloom — Design Notes (`DESIGN.md`)

> **Status:** Working notes, created 2026-12-01. The original approved `DESIGN.md` was never added to this repository (see `PROGRESS.md`). This file records design decisions made since then. It does not replace `PRD.md` or the reference mockups in `design/references/`. Add the approved design spec here if it exists elsewhere.

## Section 04 — Baking Journey: From Flour to Flavour

**Animation style (revised 2026-12-01): seamless infinite card marquee.** This replaces the earlier pinned, scroll-scrubbed horizontal track.

| Aspect | Decision |
| :--- | :--- |
| Motion | The four journey cards (Ingredients, Kneading, Baking, Freshly Baked) move continuously right to left at a slow linear speed of ~36 px/s (`ease: "none"`). |
| Loop | The card set is rendered three times. The track moves exactly one set's width (cards + trailing gap, measured sub-pixel) per cycle, then repeats, so the reset is invisible at every viewport width. Copies 2–3 are `aria-hidden` and `inert`. |
| Scrolling | No pin. The page scrolls vertically through the section normally, including with the wheel or a touch swipe over the cards. |
| Pausing | Pauses on mouse hover, keyboard focus inside the track (the track is a focusable `region`), and while the section is off-screen. A visible Pause/Play button (44px tall) above the track keeps the user's choice through hover and focus. |
| Touch | A horizontal drag scrubs the loop and pauses it while the finger is down; it resumes on release. `touch-action: pan-y` keeps vertical swipes as page scroll. |
| Reduced motion | `prefers-reduced-motion: reduce` gives a static grid of the four cards (1 / 2 / 4 columns), with no duplicates, no movement and no control. |
| Visual design | Unchanged: `GlassCard` lite panels, 4:3 photos, numbered gold badges, Fraunces italic titles, gold timeline dot, subtle vertical stagger at ≥1024px. Card widths: 82vw (max 360px) on phones, 370px from `sm`, 440px from `lg`. |
| Implementation | `components/motion/InfiniteMarquee.tsx` (GSAP repeating tween, existing dependency) used by `components/sections/JourneySection.tsx`. |
