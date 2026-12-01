"use client";

import { useRef, type ReactNode } from "react";
import { ensureGsapRegistered, gsap, useGSAP } from "@/lib/gsap";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

interface MaskRevealProps {
  /** Reveal geometry: standard inset reveal or arched doorway reveal */
  shape?: "card" | "arch";
  /** Optional delay in seconds for staggered bento grids */
  delay?: number;
  className?: string;
  children: ReactNode;
}

export function MaskReveal({
  shape = "card",
  delay = 0,
  className = "",
  children,
}: MaskRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useSmoothScroll();

  useGSAP(
    () => {
      ensureGsapRegistered();
      const el = containerRef.current;
      if (!el || prefersReducedMotion) return;

      const supportsClipPath =
        typeof CSS !== "undefined" &&
        typeof CSS.supports === "function" &&
        CSS.supports("clip-path", "inset(0% 0% 0% 0%)");

      const fromVars: gsap.TweenVars = supportsClipPath
        ? shape === "arch"
          ? {
              clipPath: "inset(16% 12% 0% 12% round 10rem 10rem 1.5rem 1.5rem)",
              opacity: 0.25,
              scale: 1.05,
            }
          : {
              clipPath: "inset(12% 0% 0% 0% round 1.5rem)",
              opacity: 0.15,
              y: 22,
            }
        : { opacity: 0, y: 20 };

      const toVars: gsap.TweenVars = supportsClipPath
        ? shape === "arch"
          ? {
              clipPath: "inset(0% 0% 0% 0% round 10rem 10rem 1.5rem 1.5rem)",
              opacity: 1,
              scale: 1,
              duration: 0.95,
              delay,
              ease: "power3.out",
            }
          : {
              clipPath: "inset(0% 0% 0% 0% round 1.5rem)",
              opacity: 1,
              y: 0,
              duration: 0.78,
              delay,
              ease: "power3.out",
            }
        : {
            opacity: 1,
            y: 0,
            duration: 0.7,
            delay,
            ease: "power3.out",
          };

      const tween = gsap.fromTo(el, fromVars, {
        ...toVars,
        scrollTrigger: {
          trigger: el,
          start: "top 86%",
          once: true,
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
        gsap.set(el, { clearProps: "clipPath,opacity,transform" });
      };
    },
    { scope: containerRef, dependencies: [shape, delay, prefersReducedMotion] },
  );

  return (
    <div ref={containerRef} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}
