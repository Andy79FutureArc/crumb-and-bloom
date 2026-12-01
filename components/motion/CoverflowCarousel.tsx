"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Draggable, ensureGsapRegistered, gsap } from "@/lib/gsap";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import type { PrototypeProductItem } from "@/lib/data/mockCatalogue";
import { ProductCard } from "@/components/ui/ProductCard";

interface CoverflowCarouselProps {
  items: readonly PrototypeProductItem[];
  initialIndex?: number;
}

function getCircularOffset(index: number, activeIndex: number, total: number) {
  let offset = index - activeIndex;
  const half = Math.floor(total / 2);
  if (offset > half) offset -= total;
  if (offset < -half) offset += total;
  return offset;
}

export function CoverflowCarousel({
  items,
  initialIndex = 2,
}: CoverflowCarouselProps) {
  const { prefersReducedMotion } = useSmoothScroll();
  const safeInitial = Math.max(0, Math.min(items.length - 1, initialIndex));
  const [activeIndex, setActiveIndex] = useState(safeInitial);

  const stageRef = useRef<HTMLDivElement>(null);
  const lastDragEndAtRef = useRef<number>(0);
  const didDragRef = useRef<boolean>(false);

  const step = useCallback(
    (delta: number) => {
      setActiveIndex((prev) => (prev + delta + items.length) % items.length);
    },
    [items.length],
  );

  const wasRecentlyDragged = useCallback(() => {
    return performance.now() - lastDragEndAtRef.current < 180;
  }, []);

  useEffect(() => {
    ensureGsapRegistered();
    const triggerEl = stageRef.current;
    if (!triggerEl || prefersReducedMotion) return;

    const proxy = document.createElement("div");
    let startX = 0;

    const instances = Draggable.create(proxy, {
      trigger: triggerEl,
      type: "x",
      allowNativeTouchScrolling: true,
      dragClickables: false,
      minimumMovement: 10,
      onPress() {
        startX = this.x;
        didDragRef.current = false;
      },
      onDrag() {
        if (Math.abs(this.x - startX) > 10) {
          didDragRef.current = true;
        }
      },
      onDragEnd() {
        const deltaX = this.x - startX;
        if (didDragRef.current) {
          lastDragEndAtRef.current = performance.now();
        }
        if (deltaX <= -42) {
          step(1);
        } else if (deltaX >= 42) {
          step(-1);
        }
        gsap.set(proxy, { x: 0 });
      },
    });

    return () => {
      for (const instance of instances) {
        instance.kill();
      }
    };
  }, [prefersReducedMotion, step]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    }
  };

  const activeItem = items[activeIndex];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Customer Favourites Product Carousel"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="mt-12 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-chocolate"
    >
      <p className="sr-only" aria-live="polite">
        Showing {activeItem.name} ({activeIndex + 1} of {items.length})
      </p>

      <div className="flex items-center justify-center gap-2 sm:gap-5">
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous featured product"
          className="cb-interactive-lift hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-chocolate/25 bg-cream/55 text-chocolate hover:bg-cream focus-visible:outline-2 focus-visible:outline-chocolate sm:inline-flex"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* 3D Perspective Stage */}
        <div
          ref={stageRef}
          className="relative flex h-[445px] w-full max-w-5xl touch-pan-y select-none items-center justify-center overflow-hidden [perspective:1200px] sm:h-[470px]"
        >
          {items.map((item, idx) => {
            const offset = getCircularOffset(idx, activeIndex, items.length);
            const absOffset = Math.abs(offset);
            const isActive = offset === 0;

            let transformValue = "translate3d(0, 0, 0) scale(1)";
            let opacity = 1;
            let zIndex = 30;

            if (prefersReducedMotion) {
              opacity = isActive ? 1 : 0;
              zIndex = isActive ? 30 : 0;
              transformValue = "translate3d(0, 0, 0)";
            } else if (absOffset === 1) {
              const dir = offset > 0 ? 1 : -1;
              transformValue = `translate3d(${dir * 62}%, 0, -90px) rotateY(${
                -dir * 16
              }deg) scale(0.86)`;
              opacity = 0.92;
              zIndex = 20;
            } else if (absOffset >= 2) {
              const dir = offset > 0 ? 1 : -1;
              transformValue = `translate3d(${dir * 116}%, 0, -180px) rotateY(${
                -dir * 26
              }deg) scale(0.74)`;
              opacity = 0.72;
              zIndex = 10;
            }

            return (
              <div
                key={item.id}
                onClick={() => {
                  if (!isActive && !wasRecentlyDragged()) {
                    setActiveIndex(idx);
                  }
                }}
                aria-hidden={!isActive}
                style={{
                  transform: transformValue,
                  opacity,
                  zIndex,
                }}
                className={`absolute w-[285px] sm:w-[325px] ${
                  prefersReducedMotion
                    ? ""
                    : "transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                } ${
                  isActive
                    ? "cursor-grab active:cursor-grabbing"
                    : "hidden cursor-pointer md:block"
                }`}
              >
                <ProductCard
                  product={item}
                  isActive={isActive}
                  wasRecentlyDragged={wasRecentlyDragged}
                />
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next featured product"
          className="cb-interactive-lift hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-chocolate/25 bg-cream/55 text-chocolate hover:bg-cream focus-visible:outline-2 focus-visible:outline-chocolate sm:inline-flex"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Mobile controls + Pagination dots */}
      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous featured product"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-chocolate/25 bg-cream/55 text-chocolate hover:bg-cream focus-visible:outline-2 focus-visible:outline-chocolate sm:hidden"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="flex items-center gap-2" role="tablist" aria-label="Choose featured product">
          {items.map((item, idx) => {
            const selected = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-label={`Show ${item.name}`}
                onClick={() => setActiveIndex(idx)}
                className="flex h-8 w-8 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-chocolate"
              >
                <span
                  className={`block rounded-full transition-all duration-200 ${
                    selected
                      ? "h-2.5 w-6 bg-chocolate"
                      : "h-2.5 w-2.5 bg-cream/85 hover:bg-chocolate/50"
                  }`}
                />
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next featured product"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-chocolate/25 bg-cream/55 text-chocolate hover:bg-cream focus-visible:outline-2 focus-visible:outline-chocolate sm:hidden"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
