import { Hero } from "@/components/home/Hero";
import { FleetNetwork } from "@/components/home/FleetNetwork";
import { Showcase } from "@/components/home/Showcase";
import { HighlightsBento } from "@/components/home/HighlightsBento";
import { CollectionSphere } from "@/components/home/CollectionSphere";
import { MarketplacePreview } from "@/components/home/MarketplacePreview";
import { CustomizationPreview } from "@/components/home/CustomizationPreview";
import { CorporateSection } from "@/components/home/CorporateSection";
import { HowItWorks } from "@/components/home/HowItWorks";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FleetNetwork />
      <Showcase />
      <HighlightsBento />
      <CollectionSphere />
      <MarketplacePreview />
      <CustomizationPreview />
      <CorporateSection />
      <HowItWorks />
    </>
  );
}
