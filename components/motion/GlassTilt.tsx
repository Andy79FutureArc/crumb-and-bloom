"use client";

import { useRef, type ReactNode } from "react";
import { ensureGsapRegistered, gsap, useGSAP } from "@/lib/gsap";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

interface GlassTiltProps {
  maxTiltDeg?: number;
  className?: string;
  children: ReactNode;
}

export function GlassTilt({
  maxTiltDeg = 6,
  className = "",
  children,
}: GlassTiltProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useSmoothScroll();

  useGSAP(
    () => {
      ensureGsapRegistered();
      const el = cardRef.current;
      const sheen = sheenRef.current;
      if (!el || prefersReducedMotion) return;

      // Only attach pointer tilt on fine-pointer hover-capable devices
      const finePointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)",
      ).matches;
      if (!finePointer) return;

      gsap.set(el, { transformPerspective: 900, transformStyle: "preserve-3d" });

      // quickTo needs GSAP's canonical names (rotationX/Y); the rotateX alias can't be reset.
      const rotXTo = gsap.quickTo(el, "rotationX", {
        duration: 0.35,
        ease: "power3.out",
      });
      const rotYTo = gsap.quickTo(el, "rotationY", {
        duration: 0.35,
        ease: "power3.out",
      });

      const handlePointerMove = (event: PointerEvent) => {
        const rect = el.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;

        const normX = (event.clientX - rect.left) / rect.width;
        const normY = (event.clientY - rect.top) / rect.height;

        const tiltY = (normX - 0.5) * 2 * maxTiltDeg;
        const tiltX = (0.5 - normY) * 2 * maxTiltDeg;

        rotXTo(tiltX);
        rotYTo(tiltY);

        if (sheen) {
          sheen.style.opacity = "1";
          sheen.style.background = `radial-gradient(240px circle at ${Math.round(
            normX * 100,
          )}% ${Math.round(
            normY * 100,
          )}%, rgba(255, 253, 249, 0.28) 0%, rgba(213, 161, 93, 0.12) 45%, transparent 75%)`;
        }
      };

      const handlePointerLeave = () => {
        rotXTo(0);
        rotYTo(0);
        if (sheen) {
          sheen.style.opacity = "0";
        }
      };

      el.addEventListener("pointermove", handlePointerMove);
      el.addEventListener("pointerleave", handlePointerLeave);

      return () => {
        el.removeEventListener("pointermove", handlePointerMove);
        el.removeEventListener("pointerleave", handlePointerLeave);
        gsap.set(el, { clearProps: "transform" });
      };
    },
    { scope: cardRef, dependencies: [maxTiltDeg, prefersReducedMotion] },
  );

  return (
    <div ref={cardRef} className={`relative will-change-transform ${className}`}>
      <div
        ref={sheenRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] transition-opacity duration-300"
      />
      {children}
    </div>
  );
}
