"use client";

import { useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { ensureGsapRegistered, gsap, useGSAP } from "@/lib/gsap";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

interface KineticTextProps {
  tagline: string;
}

export function KineticText({ tagline }: KineticTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLParagraphElement>(null);
  const marqueeTrackRef = useRef<HTMLDivElement>(null);
  const marqueeTweenRef = useRef<gsap.core.Tween | null>(null);

  const { prefersReducedMotion } = useSmoothScroll();
  const [paused, setPaused] = useState(false);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const wordmark = wordmarkRef.current;
      const track = marqueeTrackRef.current;
      if (!wordmark || prefersReducedMotion) return;

      const revealTween = gsap.fromTo(
        wordmark,
        { yPercent: 45, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 92%",
            once: true,
          },
        },
      );

      if (track) {
        marqueeTweenRef.current = gsap.to(track, {
          xPercent: -50,
          duration: 28,
          ease: "none",
          repeat: -1,
        });
      }

      return () => {
        revealTween.scrollTrigger?.kill();
        revealTween.kill();
        marqueeTweenRef.current?.kill();
        marqueeTweenRef.current = null;
        gsap.set(wordmark, { clearProps: "transform,opacity" });
        if (track) gsap.set(track, { clearProps: "transform" });
      };
    },
    { scope: containerRef, dependencies: [prefersReducedMotion] },
  );

  const toggleMarquee = () => {
    setPaused((prev) => {
      const next = !prev;
      if (marqueeTweenRef.current) {
        if (next) marqueeTweenRef.current.pause();
        else marqueeTweenRef.current.resume();
      }
      return next;
    });
  };

  return (
    <div ref={containerRef} className="mt-10">
      {/* Accessible pauseable tagline marquee (auto-disabled under reduced motion) */}
      <div className="flex items-center justify-between gap-4 border-y border-cream/15 py-3">
        {prefersReducedMotion ? (
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-gold/90">
            {tagline}
          </p>
        ) : (
          <div className="relative flex-1 overflow-hidden" aria-hidden="true">
            <div
              ref={marqueeTrackRef}
              className="flex w-max items-center gap-10 whitespace-nowrap text-xs font-medium uppercase tracking-[0.28em] text-gold/85 will-change-transform"
            >
              {Array.from({ length: 8 }).map((_, idx) => (
                <span key={idx} className="inline-flex items-center gap-6">
                  <span>{tagline}</span>
                  <span className="h-1.5 w-1.5 rotate-45 bg-cream/40" />
                </span>
              ))}
            </div>
          </div>
        )}

        {!prefersReducedMotion ? (
          <button
            type="button"
            onClick={toggleMarquee}
            aria-pressed={paused}
            aria-label={paused ? "Play tagline marquee" : "Pause tagline marquee"}
            className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border border-cream/25 px-3 text-[11px] font-medium text-cream/85 hover:bg-cream/10 focus-visible:outline-2 focus-visible:outline-cream"
          >
            {paused ? (
              <>
                <Play className="h-3 w-3" aria-hidden="true" />
                <span>Play</span>
              </>
            ) : (
              <>
                <Pause className="h-3 w-3" aria-hidden="true" />
                <span>Pause</span>
              </>
            )}
          </button>
        ) : null}
      </div>

      {/* Oversized cropped Crumb & Bloom kinetic wordmark */}
      <div
        aria-hidden="true"
        className="mt-8 overflow-hidden border-b border-cream/15 pb-3 text-center"
      >
        <p
          ref={wordmarkRef}
          className="font-display-editorial select-none whitespace-nowrap text-[clamp(3.15rem,13.5vw,11rem)] font-semibold italic leading-[0.86] tracking-tight text-cream/20 will-change-transform"
        >
          Crumb <span className="text-[0.68em]">&amp;</span> Bloom
        </p>
      </div>
    </div>
  );
}
