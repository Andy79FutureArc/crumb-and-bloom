"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/components/cart/CartContext";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";

export default function CartPage() {
  const { items, totalCount, updateQuantity, removeItem, clearCart } = useCart();

  return (
    <>
      <main className="bg-stage-hero flex flex-1 justify-center px-4 pb-20 pt-32 sm:px-8 lg:px-12">
        <div className="w-full max-w-4xl">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-cream/80">
              SHOPPING BAG
            </p>
            <h1 className="font-display-editorial mt-2 text-4xl font-semibold italic text-cream sm:text-5xl">
              Your Cart ({totalCount})
            </h1>
          </div>

          <GlassCard variant="blur" className="p-6 sm:p-8">
            {items.length === 0 ? (
              <div className="py-10 text-center">
                <ShoppingBag
                  className="mx-auto h-10 w-10 text-cream/75"
                  aria-hidden="true"
                />
                <p className="font-display-editorial mt-4 text-2xl font-semibold italic text-cream">
                  Your shopping bag is empty
                </p>
                <p className="mx-auto mt-2 max-w-md text-sm text-cream/80">
                  Add items from Customer Favourites on the homepage to preview
                  persistent cart behaviour.
                </p>
                <div className="mt-7 flex justify-center gap-3">
                  <Button href="/" variant="cream" size="md">
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Explore Homepage</span>
                  </Button>
                  <Button href="/shop" variant="glass" size="md">
                    Browse Shop
                  </Button>
                </div>
              </div>
            ) : (
              <div>
                <ul className="divide-y divide-cream/15">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex items-center gap-4">
                        <Image
                          src={item.imageSrc}
                          alt={item.name}
                          width={80}
                          height={80}
                          className="h-20 w-20 rounded-2xl object-cover"
                        />
                        <div>
                          <Link
                            href={`/shop/${item.slug}`}
                            className="font-display-editorial text-xl font-semibold text-cream hover:underline"
                          >
                            {item.name}
                          </Link>
                          <p className="text-xs text-cream/75">
                            {item.priceDisplay} {item.unitDisplay}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-4 sm:justify-end">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            aria-label={`Decrease ${item.name} quantity`}
                            className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/30 text-cream hover:bg-cream/15"
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <span className="min-w-8 text-center text-sm font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            aria-label={`Increase ${item.name} quantity`}
                            className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/30 text-cream hover:bg-cream/15"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="flex h-9 w-9 items-center justify-center rounded-full text-cream/75 hover:bg-cream/10 hover:text-cream"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 rounded-2xl border border-cream/20 bg-chocolate/45 px-4 py-3 text-xs leading-relaxed text-cream/85">
                  <strong>Release A Prototype Notice:</strong> Prices are
                  [PLACEHOLDER]. Server-side stock validation, pickup/local
                  delivery slots, coupons, and Razorpay/offline checkout
                  activate in Stages 7–8.
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <Button href="/" variant="glass" size="md">
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Continue Browsing</span>
                  </Button>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="text-xs text-cream/75 underline hover:text-cream"
                  >
                    Clear Bag
                  </button>
                </div>
              </div>
            )}
          </GlassCard>
        </div>
      </main>
      <Footer />
    </>
  );
}
