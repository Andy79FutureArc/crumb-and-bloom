"use client";

import { useRef, type ReactNode } from "react";
import { ensureGsapRegistered, gsap, useGSAP } from "@/lib/gsap";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

interface ParallaxLayerProps {
  /** Vertical travel in px across section scroll (positive moves upward on scroll) */
  offsetY?: number;
  /** Optional subtle horizontal travel in px on desktop */
  offsetX?: number;
  /** CSS selector or element id for scroll trigger container (defaults to self) */
  triggerSelector?: string;
  className?: string;
  children: ReactNode;
}

export function ParallaxLayer({
  offsetY = 36,
  offsetX = 0,
  triggerSelector,
  className = "",
  children,
}: ParallaxLayerProps) {
  const layerRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useSmoothScroll();

  useGSAP(
    () => {
      ensureGsapRegistered();
      const el = layerRef.current;
      if (!el || prefersReducedMotion) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        const triggerTarget = triggerSelector
          ? document.querySelector(triggerSelector) || el
          : el;

        const tween = gsap.fromTo(
          el,
          { y: offsetY, x: -offsetX },
          {
            y: -offsetY,
            x: offsetX,
            ease: "none",
            scrollTrigger: {
              trigger: triggerTarget,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );

        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
          gsap.set(el, { clearProps: "transform" });
        };
      });

      return () => mm.revert();
    },
    {
      scope: layerRef,
      dependencies: [offsetY, offsetX, triggerSelector, prefersReducedMotion],
    },
  );

  return (
    <div ref={layerRef} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}
