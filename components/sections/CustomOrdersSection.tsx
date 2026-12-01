import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SECTION_ASSETS } from "@/lib/assets/manifest";
import {
  CUSTOM_CATEGORIES,
  CUSTOM_OCCASIONS,
  CUSTOM_ORDERS_COPY,
} from "@/lib/constants";
import { GlassTilt } from "@/components/motion/GlassTilt";
import { BakeryItemIcon, OccasionIcon } from "@/components/ui/BakeryIcons";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";

export function CustomOrdersSection() {
  return (
    <section
      id="custom-orders"
      aria-labelledby="custom-orders-heading"
      className="bg-stage-custom bg-fixed-layer relative overflow-hidden px-4 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Left editorial copy + 4 occasion glass tiles + CTA */}
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.26em] text-cream/85">
            <span className="h-px w-8 bg-cream/60" aria-hidden="true" />
            <span>{CUSTOM_ORDERS_COPY.eyebrow}</span>
            <span className="h-px w-8 bg-cream/60" aria-hidden="true" />
          </div>

          <h2
            id="custom-orders-heading"
            className="font-display-editorial mt-4 text-4xl font-semibold italic leading-[1.02] text-cream sm:text-5xl"
          >
            {CUSTOM_ORDERS_COPY.headlineLine1}
            <span className="block">{CUSTOM_ORDERS_COPY.headlineLine2}</span>
          </h2>

          <p className="mt-4 max-w-md text-base leading-relaxed text-cream/85">
            {CUSTOM_ORDERS_COPY.description}
          </p>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {CUSTOM_OCCASIONS.map((occasion) => (
              <GlassTilt key={occasion.id} maxTiltDeg={7} className="rounded-2xl">
                <Link
                  href={`/custom-orders?occasion=${occasion.id}`}
                  className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-cream"
                >
                  <GlassCard
                    variant="lite"
                    className="cb-interactive-lift flex flex-col items-center justify-center gap-2 rounded-2xl px-3 py-4 text-center"
                  >
                    <OccasionIcon
                      icon={occasion.icon}
                      className="h-6 w-6 text-cream"
                    />
                    <span className="text-xs font-medium text-cream/95">
                      {occasion.label}
                    </span>
                  </GlassCard>
                </Link>
              </GlassTilt>
            ))}
          </div>

          <div className="mt-7">
            <Button
              href={CUSTOM_ORDERS_COPY.primaryCta.href}
              variant="cream"
              size="lg"
            >
              <span>{CUSTOM_ORDERS_COPY.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>

        {/* Center celebratory cake visual matching 05-custom.jpg */}
        <div className="flex justify-center lg:col-span-4">
          <div className="relative w-full max-w-sm overflow-hidden rounded-t-[10rem] rounded-b-3xl border border-gold/45 shadow-[0_24px_65px_-20px_rgba(213,161,93,0.48)]">
            <Image
              src={SECTION_ASSETS.customOrders.celebrationCake}
              alt="Two-tier vanilla buttercream celebration cake with blush roses and berries (illustrative prototype)"
              width={900}
              height={1200}
              sizes="(max-width: 1024px) 90vw, 380px"
              className="aspect-[3/4] w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-chocolate-deep/45 via-transparent to-transparent"
            />
          </div>
        </div>

        {/* Right vertical liquid-glass category panel with pointer-reactive tilt */}
        <div className="lg:col-span-3">
          <GlassTilt maxTiltDeg={5} className="rounded-3xl">
            <GlassCard variant="blur" className="divide-y divide-cream/20 p-2">
              {CUSTOM_CATEGORIES.map((category) => (
                <Link
                  key={category.id}
                  href={category.href}
                  className="cb-interactive-lift group flex min-h-[76px] items-center justify-between gap-3 rounded-2xl px-4 py-4 hover:bg-cream/10 focus-visible:outline-2 focus-visible:outline-cream"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cream/30 bg-cream/10 text-cream">
                      <BakeryItemIcon icon={category.icon} className="h-5 w-5" />
                    </div>
                    <span className="font-display-editorial text-lg font-medium italic text-cream">
                      {category.label}
                    </span>
                  </div>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-cream/35 text-cream transition-transform duration-200 group-hover:translate-x-0.5">
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </GlassCard>
          </GlassTilt>
        </div>
      </div>
    </section>
  );
}
