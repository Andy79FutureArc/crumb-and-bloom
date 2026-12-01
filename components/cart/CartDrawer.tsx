"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart } from "@/components/cart/CartContext";
import { Button } from "@/components/ui/Button";

export function CartDrawer() {
  const {
    items,
    totalCount,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isDrawerOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeDrawer();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [isDrawerOpen, closeDrawer]);

  return (
    <div
      className={`fixed inset-0 z-[70] transition-opacity duration-200 ${
        isDrawerOpen
          ? "pointer-events-auto opacity-100"
          : "pointer-events-none opacity-0"
      }`}
      aria-hidden={!isDrawerOpen}
    >
      <div
        className="absolute inset-0 bg-chocolate-deep/70"
        onClick={closeDrawer}
      />

      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Bag"
        className={`relative ml-auto flex h-full w-full max-w-md flex-col border-l border-cream/25 bg-chocolate text-cream shadow-2xl transition-transform duration-300 ease-out ${
          isDrawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-cream/15 px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-gold" aria-hidden="true" />
            <h2 className="font-display-editorial text-2xl font-semibold italic text-cream">
              Your Bag ({totalCount})
            </h2>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={closeDrawer}
            aria-label="Close shopping bag"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/25 text-cream hover:bg-cream/10 focus-visible:outline-2 focus-visible:outline-cream"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-cream/25 bg-cream/10">
                <ShoppingBag className="h-7 w-7 text-cream/80" aria-hidden="true" />
              </div>
              <p className="font-display-editorial mt-4 text-2xl font-semibold italic text-cream">
                Your bag is empty
              </p>
              <p className="mt-2 max-w-xs text-sm text-cream/75">
                Explore Customer Favourites or browse the catalogue to preview
                items in your bag.
              </p>
              <div className="mt-6">
                <Button href="/shop" variant="cream" size="md" onClick={closeDrawer}>
                  Browse Menu
                </Button>
              </div>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center gap-4 rounded-2xl border border-cream/20 bg-chocolate-deep/45 p-3.5"
                >
                  <Image
                    src={item.imageSrc}
                    alt={item.name}
                    width={72}
                    height={72}
                    className="h-18 w-18 shrink-0 rounded-xl object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/shop/${item.slug}`}
                      onClick={closeDrawer}
                      className="font-display-editorial block truncate text-lg font-semibold text-cream hover:underline"
                    >
                      {item.name}
                    </Link>
                    <p className="text-xs text-cream/75">
                      {item.priceDisplay} {item.unitDisplay}
                    </p>

                    <div className="mt-2.5 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        aria-label={`Decrease ${item.name} quantity`}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-cream/30 text-cream hover:bg-cream/15 focus-visible:outline-2 focus-visible:outline-cream"
                      >
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <span className="min-w-6 text-center text-sm font-semibold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        aria-label={`Increase ${item.name} quantity`}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-cream/30 text-cream hover:bg-cream/15 focus-visible:outline-2 focus-visible:outline-cream"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    aria-label={`Remove ${item.name}`}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-cream/70 hover:bg-cream/10 hover:text-cream focus-visible:outline-2 focus-visible:outline-cream"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-cream/15 bg-chocolate-deep/60 px-6 py-5">
          <div className="rounded-xl border border-cream/20 bg-chocolate/70 px-3.5 py-2.5 text-[11px] leading-relaxed text-cream/80">
            <strong>Release A Prototype:</strong> Prices are `[PLACEHOLDER]` and
            live stock validation, slots, and Razorpay/offline checkout activate
            in Stages 7–8.
          </div>

          <div className="mt-4 flex items-center justify-between text-sm">
            <span className="text-cream/80">Estimated Subtotal</span>
            <span className="font-semibold text-cream">[PLACEHOLDER]</span>
          </div>

          <div className="mt-4 flex flex-col gap-2.5">
            <Button href="/cart" variant="cream" size="md" onClick={closeDrawer}>
              Review Bag ({totalCount})
            </Button>
            {items.length > 0 ? (
              <button
                type="button"
                onClick={clearCart}
                className="py-1.5 text-center text-xs text-cream/70 underline hover:text-cream"
              >
                Clear Prototype Bag
              </button>
            ) : null}
          </div>
        </div>
      </aside>
    </div>
  );
}
