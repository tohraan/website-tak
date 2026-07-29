import { HomeHero } from "@/components/home/HomeHero";
import { HomeSearch } from "@/components/home/HomeSearch";
import { HomeMarquee } from "@/components/home/HomeMarquee";
import { HomeProcessDark } from "@/components/home/HomeProcessDark";
import { HomeBento } from "@/components/home/HomeBento";
import { HomeBuildSpec } from "@/components/home/HomeBuildSpec";
import { HomeGallery } from "@/components/home/HomeGallery";
import { HomeSteps } from "@/components/home/HomeSteps";
import { HomeProof } from "@/components/home/HomeProof";
import { HomeStats } from "@/components/home/HomeStats";
import { HomeFinalCTA } from "@/components/home/HomeFinalCTA";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeSearch />
      <HomeMarquee />
      <HomeProcessDark />
      <HomeBento />
      <HomeBuildSpec />
      <HomeGallery />
      <HomeSteps />
      <HomeProof />
      <HomeStats />
      <HomeFinalCTA />
    </>
  );
}
