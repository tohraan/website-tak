import type { Metadata } from "next";
import { CorporateHero } from "@/components/corporate/CorporateHero";
import { CorporatePrograms } from "@/components/corporate/CorporatePrograms";
import { CorporateProcess } from "@/components/corporate/CorporateProcess";
import { CorporateCTA } from "@/components/corporate/CorporateCTA";

export const metadata: Metadata = {
  title: "Corporate & Institutional | The Aviator's Keep",
  description:
    "Corporate gifting, airline recognition programs, retirement commissions, and retail partnerships — hand-built aviation shadow-box frames at scale.",
};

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
