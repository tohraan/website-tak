import { Hero } from "@/components/home/Hero";
import { FeaturedCollection } from "@/components/home/FeaturedCollection";
import { MarketplacePreview } from "@/components/home/MarketplacePreview";
import { CustomizationPreview } from "@/components/home/CustomizationPreview";
import { CorporateSection } from "@/components/home/CorporateSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedCollection />
      <MarketplacePreview />
      <CustomizationPreview />
      <CorporateSection />
    </>
  );
}
