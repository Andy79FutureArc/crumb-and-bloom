"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, ShoppingBag } from "lucide-react";
import type { PrototypeProductItem } from "@/lib/data/mockCatalogue";
import { BESTSELLERS_COPY } from "@/lib/constants";
import { useCart } from "@/components/cart/CartContext";
import { BakeryItemIcon } from "@/components/ui/BakeryIcons";
import { GlassCard } from "@/components/ui/GlassCard";

interface ProductCardProps {
  product: PrototypeProductItem;
  isActive: boolean;
  /** Guard flag from parent CoverflowCarousel preventing accidental click after drag */
  wasRecentlyDragged: () => boolean;
}

export function ProductCard({
  product,
  isActive,
  wasRecentlyDragged,
}: ProductCardProps) {
  const [addedFeedback, setAddedFeedback] = useState(false);
  const { addItem, openDrawer } = useCart();

  const handleAdd = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    if (wasRecentlyDragged()) {
      event.preventDefault();
      return;
    }
    addItem(product, 1);
    openDrawer();
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1600);
  };

  return (
    <GlassCard
      variant={isActive ? "cream" : "lite"}
      className={`flex h-full flex-col justify-between p-5 text-chocolate transition-shadow duration-300 sm:p-6 ${
        isActive
          ? "shadow-[0_28px_64px_-20px_rgba(45,24,18,0.48)]"
          : "bg-cream/80 border-warm-white/75"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-full border border-chocolate/20 bg-cream text-chocolate">
          <BakeryItemIcon icon={product.icon} className="h-4 w-4" />
        </div>
        {product.badge ? (
          <span className="rounded-full bg-terracotta-deep px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-cream">
            {product.badge}
          </span>
        ) : (
          <span className="rounded-full border border-chocolate/20 bg-cream/70 px-2.5 py-0.5 text-[10px] font-medium text-chocolate/75">
            {product.category}
          </span>
        )}
      </div>

      <div className="my-4 overflow-hidden rounded-2xl border border-chocolate/10 bg-cream/60">
        <Image
          src={product.imageSrc}
          alt={product.imageAlt}
          width={900}
          height={900}
          sizes="(max-width: 640px) 285px, 325px"
          draggable={false}
          className="aspect-square w-full select-none object-cover"
        />
      </div>

      <div>
        <Link
          href={`/shop/${product.slug}`}
          tabIndex={isActive ? 0 : -1}
          onClick={(event) => {
            if (wasRecentlyDragged()) {
              event.preventDefault();
            }
          }}
          className="font-display-editorial inline-block text-xl font-semibold text-chocolate hover:underline focus-visible:outline-2 focus-visible:outline-chocolate sm:text-2xl"
        >
          {product.name}
        </Link>

        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-chocolate/80 sm:text-sm">
          {product.shortDescription}
        </p>

        <div className="mt-4 flex items-center justify-between gap-2">
          <div>
            <span className="text-sm font-bold text-chocolate sm:text-base">
              {product.priceDisplay}
            </span>
            <span className="ml-1 text-[11px] text-chocolate/70">
              {product.unitDisplay}
            </span>
          </div>

          <button
            type="button"
            tabIndex={isActive ? 0 : -1}
            onClick={handleAdd}
            aria-label={`Add ${product.name} to cart (prototype)`}
            className={`cb-interactive-lift inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold tracking-wide focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chocolate ${
              addedFeedback
                ? "bg-chocolate text-cream"
                : "bg-terracotta-deep text-cream hover:bg-chocolate"
            }`}
          >
            {addedFeedback ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Added (Preview)</span>
              </>
            ) : (
              <>
                <span>{BESTSELLERS_COPY.ctaLabel}</span>
                <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      </div>
    </GlassCard>
  );
}
