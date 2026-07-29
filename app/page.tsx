import { CinematicHero } from "@/components/home/CinematicHero";
import { BrandStory } from "@/components/home/BrandStory";
import { ProductShowcase } from "@/components/home/ProductShowcase";
import { CustomizationExperience } from "@/components/home/CustomizationExperience";
import { CollectionsTeaser } from "@/components/home/CollectionsTeaser";
import { CorporateTeaser } from "@/components/home/CorporateTeaser";
import { ProofSection } from "@/components/home/ProofSection";
import { FinalCTA } from "@/components/home/FinalCTA";

export default function HomePage() {
  return (
    <>
      <CinematicHero />
      <BrandStory />
      <ProductShowcase />
      <CustomizationExperience />
      <CollectionsTeaser />
      <CorporateTeaser />
      <ProofSection />
      <FinalCTA />
    </>
  );
}
