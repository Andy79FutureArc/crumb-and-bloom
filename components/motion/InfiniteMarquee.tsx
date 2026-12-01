"use client";

import { useRef, useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import { ensureGsapRegistered, gsap, useGSAP } from "@/lib/gsap";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

interface InfiniteMarqueeProps {
  /** Accessible name for the scrolling region */
  label: string;
  /** Linear travel speed in px per second */
  speed?: number;
  /** The cards; rendered three times so one set's width always covers the viewport while looping */
  children: ReactNode;
}

const COPIES = 3;

export function InfiniteMarquee({
  label,
  speed = 36,
  children,
}: InfiniteMarqueeProps) {
  const { prefersReducedMotion } = useSmoothScroll();
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const userPausedRef = useRef(false);
  const syncRef = useRef<() => void>(() => {});
  const [userPaused, setUserPaused] = useState(false);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!viewport || !track || prefersReducedMotion) return;

      let hovered = false;
      let focused = false;
      let dragging = false;
      let inView = true;
      let setWidth = 0;

      const sync = () => {
        const tween = tweenRef.current;
        if (!tween) return;
        const play = !userPausedRef.current && !hovered && !focused && !dragging && inView;
        if (play) tween.play();
        else tween.pause();
      };
      syncRef.current = sync;

      // Distance between copy 1 and copy 2 (cards + trailing gap, sub-pixel exact); the loop moves exactly this far, so the reset is invisible.
      const measure = () => {
        const [a, b] = track.children;
        return b.getBoundingClientRect().left - a.getBoundingClientRect().left;
      };
      const build = () => {
        const progress = tweenRef.current?.progress() ?? 0;
        tweenRef.current?.kill();
        setWidth = measure();
        gsap.set(track, { x: 0 });
        tweenRef.current = gsap.to(track, {
          x: -setWidth,
          duration: setWidth / speed,
          ease: "none",
          repeat: -1,
        });
        tweenRef.current.progress(progress);
        sync();
      };
      build();

      const ro = new ResizeObserver(() => {
        if (Math.abs(measure() - setWidth) > 0.5) build();
      });
      ro.observe(track);

      const io = new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        sync();
      });
      io.observe(viewport);

      const onEnter = (e: PointerEvent) => {
        if (e.pointerType === "mouse") {
          hovered = true;
          sync();
        }
      };
      const onLeave = (e: PointerEvent) => {
        if (e.pointerType === "mouse") {
          hovered = false;
          sync();
        }
      };
      const onFocusIn = () => {
        focused = true;
        sync();
      };
      const onFocusOut = (e: FocusEvent) => {
        if (!viewport.contains(e.relatedTarget as Node | null)) {
          focused = false;
          sync();
        }
      };

      // Touch/pen: horizontal drag scrubs the loop; vertical swipes stay native page scroll (touch-action: pan-y).
      let startX = 0;
      let startProgress = 0;
      const onDown = (e: PointerEvent) => {
        if (e.pointerType === "mouse" || !tweenRef.current) return;
        dragging = true;
        startX = e.clientX;
        startProgress = tweenRef.current.progress();
        sync();
      };
      const onMove = (e: PointerEvent) => {
        if (!dragging || !tweenRef.current || !setWidth) return;
        const p = startProgress - (e.clientX - startX) / setWidth;
        tweenRef.current.progress(((p % 1) + 1) % 1);
      };
      const onUp = () => {
        if (!dragging) return;
        dragging = false;
        sync();
      };

      viewport.addEventListener("pointerenter", onEnter);
      viewport.addEventListener("pointerleave", onLeave);
      viewport.addEventListener("focusin", onFocusIn);
      viewport.addEventListener("focusout", onFocusOut);
      viewport.addEventListener("pointerdown", onDown);
      viewport.addEventListener("pointermove", onMove);
      viewport.addEventListener("pointerup", onUp);
      viewport.addEventListener("pointercancel", onUp);

      return () => {
        ro.disconnect();
        io.disconnect();
        viewport.removeEventListener("pointerenter", onEnter);
        viewport.removeEventListener("pointerleave", onLeave);
        viewport.removeEventListener("focusin", onFocusIn);
        viewport.removeEventListener("focusout", onFocusOut);
        viewport.removeEventListener("pointerdown", onDown);
        viewport.removeEventListener("pointermove", onMove);
        viewport.removeEventListener("pointerup", onUp);
        viewport.removeEventListener("pointercancel", onUp);
        tweenRef.current?.kill();
        tweenRef.current = null;
        syncRef.current = () => {};
        gsap.set(track, { clearProps: "transform" });
      };
    },
    { dependencies: [prefersReducedMotion, speed] },
  );

  const togglePaused = () => {
    userPausedRef.current = !userPausedRef.current;
    setUserPaused(userPausedRef.current);
    syncRef.current();
  };

  if (prefersReducedMotion) {
    return (
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {children}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mx-auto mb-4 flex w-full max-w-7xl justify-end px-4 sm:px-8 lg:px-12">
        <button
          type="button"
          onClick={togglePaused}
          aria-pressed={userPaused}
          aria-label={userPaused ? "Play baking journey carousel" : "Pause baking journey carousel"}
          className="inline-flex h-11 items-center gap-1.5 rounded-full border border-cream/30 px-4 text-xs font-medium text-cream/90 hover:bg-cream/10 focus-visible:outline-2 focus-visible:outline-cream"
        >
          {userPaused ? (
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Pause className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span>{userPaused ? "Play" : "Pause"}</span>
        </button>
      </div>

      <div
        ref={viewportRef}
        role="region"
        aria-label={label}
        tabIndex={0}
        className="w-full touch-pan-y overflow-hidden py-2 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-cream"
      >
        <div ref={trackRef} className="flex w-max will-change-transform">
          {Array.from({ length: COPIES }).map((_, copy) => (
            <div
              key={copy}
              aria-hidden={copy > 0 || undefined}
              inert={copy > 0 || undefined}
              className="flex shrink-0 items-stretch gap-5 pr-5 lg:gap-7 lg:pr-7"
            >
              {children}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
