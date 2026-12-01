import { Suspense } from "react";
import { CUSTOM_ORDERS_COPY } from "@/lib/constants";
import { Footer } from "@/components/layout/Footer";
import { CustomEnquiryForm } from "@/components/sections/CustomEnquiryForm";
import { GlassCard } from "@/components/ui/GlassCard";

export default function CustomOrdersPage() {
  return (
    <>
      <main className="bg-stage-custom flex-1 px-4 pb-20 pt-32 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.26em] text-cream/85">
              <span className="h-px w-8 bg-cream/60" aria-hidden="true" />
              <span>{CUSTOM_ORDERS_COPY.eyebrow}</span>
              <span className="h-px w-8 bg-cream/60" aria-hidden="true" />
            </div>

            <h1 className="font-display-editorial mt-3 text-4xl font-semibold italic text-cream sm:text-5xl">
              {CUSTOM_ORDERS_COPY.headlineLine1}{" "}
              {CUSTOM_ORDERS_COPY.headlineLine2}
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-cream/85 sm:text-base">
              {CUSTOM_ORDERS_COPY.description}
            </p>
          </div>

          <div className="mt-10">
            <Suspense
              fallback={
                <GlassCard variant="lite" className="p-8 text-center text-sm text-cream/80">
                  Loading enquiry form...
                </GlassCard>
              }
            >
              <CustomEnquiryForm />
            </Suspense>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
