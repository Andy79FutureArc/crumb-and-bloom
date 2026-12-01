import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { KITCHEN_COPY } from "@/lib/constants";
import {
  PROTOTYPE_KITCHEN_CATEGORIES,
  type PrototypeCategoryItem,
} from "@/lib/data/mockCatalogue";
import { ParallaxLayer } from "@/components/motion/ParallaxLayer";
import { BakeryItemIcon } from "@/components/ui/BakeryIcons";
import { GlassCard } from "@/components/ui/GlassCard";

export function KitchenSection() {
  const [cookies, brownies, bread, cakes, pastries] =
    PROTOTYPE_KITCHEN_CATEGORIES;

  const renderCategoryCard = (
    cat: PrototypeCategoryItem,
    featuredLayout = false,
  ) => (
    <Link
      href={cat.href}
      className="group block h-full rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
    >
      <GlassCard
        variant={featuredLayout ? "blur" : "lite"}
        className={`cb-interactive-lift flex h-full flex-col justify-between overflow-hidden p-4 sm:p-5 ${
          featuredLayout ? "min-h-[300px] sm:p-6" : "min-h-[245px]"
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-cream/35 bg-cream/10 text-cream">
            <BakeryItemIcon icon={cat.icon} className="h-5 w-5" />
          </div>
          {cat.badge ? (
            <span className="rounded-full border border-cream/30 bg-chocolate/40 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-cream/90">
              {cat.badge}
            </span>
          ) : null}
        </div>

        <div className="my-3.5 overflow-hidden rounded-2xl border border-cream/20 bg-chocolate/20">
          <Image
            src={cat.imageSrc}
            alt={cat.imageAlt}
            width={900}
            height={900}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className={`w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
              featuredLayout ? "aspect-[4/3]" : "aspect-[16/10]"
            }`}
          />
        </div>

        <div>
          <h3
            className={`font-display-editorial font-semibold italic text-cream ${
              featuredLayout ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"
            }`}
          >
            {cat.title}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-cream/85 sm:text-sm">
            {cat.description}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-cream text-chocolate transition-transform duration-200 group-hover:translate-x-1">
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="text-[11px] font-medium text-cream/75">
            {cat.confirmed ? "Category Confirmed" : "Pending Confirmation"}
          </span>
        </div>
      </GlassCard>
    </Link>
  );

  return (
    <section
      id="kitchen"
      aria-labelledby="kitchen-heading"
      className="bg-stage-kitchen bg-fixed-layer relative overflow-hidden px-4 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      {/* Background slowest parallax atmospheric layer */}
      <ParallaxLayer
        offsetY={20}
        triggerSelector="#kitchen"
        className="pointer-events-none absolute -right-24 top-12 hidden md:block"
      >
        <div
          aria-hidden="true"
          className="h-96 w-96 rounded-full bg-cream/15 blur-3xl"
        />
      </ParallaxLayer>

      {/* Foreground fastest decorative depth accents (non-blocking) */}
      <ParallaxLayer
        offsetY={68}
        triggerSelector="#kitchen"
        className="pointer-events-none absolute bottom-10 left-1/3 hidden lg:block"
      >
        <div
          aria-hidden="true"
          className="h-16 w-16 rounded-full border border-cream/25 bg-gold/20 blur-sm"
        />
      </ParallaxLayer>

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
        {/* Left editorial header */}
        <div className="lg:col-span-4">
          <ParallaxLayer offsetY={16} triggerSelector="#kitchen">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.26em] text-cream/85">
              <span className="h-px w-6 bg-cream/60" aria-hidden="true" />
              <span>{KITCHEN_COPY.eyebrow}</span>
              <span className="h-px w-6 bg-cream/60" aria-hidden="true" />
            </div>

            <h2
              id="kitchen-heading"
              className="font-display-editorial mt-4 text-4xl font-semibold italic leading-[1.02] text-cream sm:text-5xl"
            >
              {KITCHEN_COPY.headlineLine1}
              <span className="block">{KITCHEN_COPY.headlineLine2}</span>
            </h2>

            <p className="mt-4 max-w-sm text-base leading-relaxed text-cream/85">
              {KITCHEN_COPY.description}
            </p>
          </ParallaxLayer>
        </div>

        {/* Asymmetric multi-layer parallax category composition */}
        <div className="lg:col-span-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
            <ParallaxLayer
              offsetY={28}
              triggerSelector="#kitchen"
              className="lg:col-span-4 lg:pt-14"
            >
              {renderCategoryCard(brownies)}
            </ParallaxLayer>

            <ParallaxLayer
              offsetY={52}
              triggerSelector="#kitchen"
              className="sm:col-span-2 lg:col-span-4 lg:-mt-4"
            >
              {renderCategoryCard(cookies, true)}
            </ParallaxLayer>

            <ParallaxLayer
              offsetY={38}
              triggerSelector="#kitchen"
              className="lg:col-span-4 lg:pt-6"
            >
              {renderCategoryCard(bread)}
            </ParallaxLayer>

            <ParallaxLayer
              offsetY={22}
              triggerSelector="#kitchen"
              className="lg:col-span-6 lg:-mt-2 lg:pl-4"
            >
              {renderCategoryCard(cakes)}
            </ParallaxLayer>

            <ParallaxLayer
              offsetY={34}
              triggerSelector="#kitchen"
              className="lg:col-span-6 lg:pt-4 lg:pr-4"
            >
              {renderCategoryCard(pastries)}
            </ParallaxLayer>
          </div>
        </div>
      </div>
    </section>
  );
}
