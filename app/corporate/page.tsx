import { pageMetadata } from "@/lib/page-metadata";
import { CorporateHero } from "@/components/corporate/CorporateHero";
import { CorporatePrograms } from "@/components/corporate/CorporatePrograms";
import { CorporateProcess } from "@/components/corporate/CorporateProcess";
import { CorporateCTA } from "@/components/corporate/CorporateCTA";

export const metadata = pageMetadata({
  title: "Corporate Aviation Gifts & Crew Awards, Dubai",
  description:
    "Corporate gifting, airline recognition programmes, retirement commissions and retail partnerships — hand-built aviation shadow-box frames at scale, from Dubai.",
  path: "/corporate",
  image: "/opengraph-image.png",
});

export default function CorporatePage() {
  return (
    <>
      <CorporateHero />
      <CorporatePrograms />
      <CorporateProcess />
      <CorporateCTA />
    </>
  );
}
