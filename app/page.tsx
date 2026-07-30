import { Hero } from "@/components/home/Hero";
import { FeaturedCollection } from "@/components/home/FeaturedCollection";
import { HighlightsBento } from "@/components/home/HighlightsBento";
import { CollectionSphere } from "@/components/home/CollectionSphere";
import { MarketplacePreview } from "@/components/home/MarketplacePreview";
import { CustomizationPreview } from "@/components/home/CustomizationPreview";
import { CorporateSection } from "@/components/home/CorporateSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedCollection />
      <HighlightsBento />
      <CollectionSphere />
      <MarketplacePreview />
      <CustomizationPreview />
      <CorporateSection />
    </>
  );
}
