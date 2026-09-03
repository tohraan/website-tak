import { Hero } from "@/components/home/Hero";
import { AirlineLoop } from "@/components/home/AirlineLoop";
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
      <AirlineLoop />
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
