import type { Metadata } from "next";
import { SITE } from "@/data/site";
import { CorporateHero } from "@/components/corporate/CorporateHero";
import { CorporatePrograms } from "@/components/corporate/CorporatePrograms";
import { CorporateProcess } from "@/components/corporate/CorporateProcess";
import { CorporateCTA } from "@/components/corporate/CorporateCTA";

export const metadata: Metadata = {
  title: "Corporate & Institutional",
  description:
    "Corporate gifting, airline recognition programmes, retirement commissions and retail partnerships — hand-built aviation shadow-box frames at scale, from Dubai.",
  alternates: { canonical: "/corporate" },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_AE",
    title: "Corporate & Institutional",
    description:
      "Recognition programmes, retirement commissions and bulk gifting — hand-built aviation shadow-box frames at scale.",
    url: "/corporate",
  },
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
