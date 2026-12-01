"use client";

import { useCallback, useRef, useState } from "react";
import { ArrowDown, ArrowRight, Mouse } from "lucide-react";
import { HERO_COPY } from "@/lib/constants";
import { ensureGsapRegistered, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { ScrollSequence } from "@/components/motion/ScrollSequence";
import { Button } from "@/components/ui/Button";

export function HeroSection() {
  const { prefersReducedMotion } = useSmoothScroll();

  const sectionRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLAnchorElement>(null);

  const progressRef = useRef<number>(0);
  const drawTriggersRef = useRef<Set<() => void>>(new Set());
  const [activeStep, setActiveStep] = useState(0);

  const registerDrawTrigger = useCallback((fn: () => void) => {
    drawTriggersRef.current.add(fn);
    return () => {
      drawTriggersRef.current.delete(fn);
    };
  }, []);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const section = sectionRef.current;

      if (prefersReducedMotion || !section) {
        progressRef.current = 0;
        setActiveStep(0);
        if (copyRef.current) copyRef.current.style.transform = "";
        if (scrollCueRef.current) scrollCueRef.current.style.opacity = "";
        return;
      }

      const syncFromProgress = (rawProgress: number) => {
        const progress = Number.isFinite(rawProgress)
          ? Math.max(0, Math.min(1, rawProgress))
          : 0;
        progressRef.current = progress;
        for (const fn of drawTriggersRef.current) fn();

        const nextStep = Math.min(
          HERO_COPY.stepCount - 1,
          Math.floor(progress * HERO_COPY.stepCount),
        );
        setActiveStep((prev) => (prev === nextStep ? prev : nextStep));

        // Subtle transform/opacity response without blocking interactive CTAs
        if (scrollCueRef.current) {
          const cueOpacity = Math.max(0, 1 - progress * 6);
          scrollCueRef.current.style.opacity = String(cueOpacity);
        }
        if (copyRef.current) {
          const shiftY = -progress * 18;
          copyRef.current.style.transform = `translate3d(0, ${shiftY}px, 0)`;
        }
      };

      // Partial pin: the sticky stage holds for the short runway (40svh mobile /
      // 70svh desktop), then scrolls away while S02 rises. Frames keep scrubbing
      // until the Hero bottom reaches 30% of the viewport, so the sequence
      // finishes while S02 is already on screen.
      const st = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom 30%",
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => syncFromProgress(self.progress),
        onRefresh: (self) => syncFromProgress(self.progress),
      });

      syncFromProgress(st.progress);

      return () => {
        st.kill();
        if (copyRef.current) {
          copyRef.current.style.transform = "";
        }
        if (scrollCueRef.current) {
          scrollCueRef.current.style.opacity = "";
        }
      };
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] },
  );

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-labelledby="hero-heading"
      className={`relative w-full shrink-0 bg-chocolate-deep [clip-path:inset(0)] ${
        prefersReducedMotion
          ? "min-h-[100svh]"
          : "h-[140svh] md:h-[170svh]"
      }`}
    >
      {/*
       * Native CSS sticky viewport (no GSAP pin-spacer): pinned only for the
       * short runway above, then released naturally into S02.
       */}
      <div className="sticky top-0 flex h-[100svh] min-h-[540px] w-full flex-col justify-between overflow-hidden px-4 pb-6 pt-24 sm:px-8 sm:pb-8 sm:pt-28 lg:px-12">
        {/* Full-bleed Canvas Sequence + Immediate Poster Fallback */}
        <ScrollSequence
          progressRef={progressRef}
          registerDrawTrigger={registerDrawTrigger}
          reducedMotion={prefersReducedMotion}
        />

        {/* Accessible HTML Overlay matching 01-hero.jpg negative-space composition */}
        <div className="relative z-10 mx-auto my-auto w-full max-w-7xl">
          <div ref={copyRef} className="max-w-xl will-change-transform">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-cream/90">
              <span className="h-px w-8 bg-cream/65" aria-hidden="true" />
              <span>{HERO_COPY.eyebrow}</span>
              <span className="h-px w-8 bg-cream/65" aria-hidden="true" />
            </div>

            <h1
              id="hero-heading"
              className="font-display-editorial mt-3 text-[clamp(2.85rem,6.4vw,5.25rem)] font-semibold italic leading-[0.94] tracking-tight text-cream drop-shadow-[0_4px_24px_rgba(45,24,18,0.45)]"
            >
              {HERO_COPY.headlineLine1}
              <span className="block">{HERO_COPY.headlineLine2}</span>
            </h1>

            <p className="mt-4 max-w-md text-base leading-relaxed text-cream/95 drop-shadow-[0_2px_12px_rgba(45,24,18,0.55)] sm:mt-5 sm:text-lg">
              {HERO_COPY.description}
            </p>

            {/* Primary & Secondary CTAs always interactive regardless of scroll progress */}
            <div className="mt-7 flex flex-wrap items-center gap-4 sm:mt-8">
              <Button href={HERO_COPY.primaryCta.href} variant="cream" size="lg">
                <span>{HERO_COPY.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                href={HERO_COPY.secondaryCta.href}
                variant="glass"
                size="lg"
              >
                <span>{HERO_COPY.secondaryCta.label}</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom scroll cue & right progress indicator matching 01-hero.jpg */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl items-end justify-between pt-4">
          <div className="w-8" aria-hidden="true" />

          <a
            ref={scrollCueRef}
            href="#kitchen"
            className="cb-interactive-lift inline-flex flex-col items-center gap-1.5 text-xs font-medium tracking-wider text-cream/90 drop-shadow hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
          >
            <Mouse className="h-4 w-4" aria-hidden="true" />
            <span>{HERO_COPY.scrollCue}</span>
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <div
            aria-hidden="true"
            className="hidden flex-col items-center gap-2 sm:flex"
          >
            {Array.from({ length: HERO_COPY.stepCount }).map((_, idx) => (
              <span
                key={idx}
                className={`rounded-full transition-all duration-200 ${
                  idx === activeStep
                    ? "h-2.5 w-2.5 bg-cream shadow-[0_0_8px_rgba(255,245,232,0.8)]"
                    : "h-1.5 w-1.5 bg-cream/45"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
