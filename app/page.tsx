import { HeroSection } from "@/components/sections/HeroSection";
import { KitchenSection } from "@/components/sections/KitchenSection";
import { BestsellersSection } from "@/components/sections/BestsellersSection";
import { JourneySection } from "@/components/sections/JourneySection";
import { CustomOrdersSection } from "@/components/sections/CustomOrdersSection";
import { SeasonalSection } from "@/components/sections/SeasonalSection";
import { VisitSection } from "@/components/sections/VisitSection";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <main className="flex flex-1 flex-col">
        <HeroSection />
        <KitchenSection />
        <BestsellersSection />
        <JourneySection />
        <CustomOrdersSection />
        <SeasonalSection />
        <VisitSection />
      </main>
      <Footer />
    </>
  );
}
