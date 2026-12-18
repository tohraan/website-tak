import { Suspense } from "react";
import type { Metadata } from "next";
import { SITE } from "@/data/site";
import { AIRLINE_COUNT, PRODUCTS } from "@/data/products";
import { CatalogClient } from "@/components/catalog/CatalogClient";

export const metadata: Metadata = {
  title: "The Fleet Archive",
  description: `Browse all ${PRODUCTS.length} hand-assembled shadow-box frames across ${AIRLINE_COUNT} airlines — Emirates, Etihad, Saudia, flydubai and more. Customize the plaque, or take it as it comes.`,
  alternates: { canonical: "/catalog" },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_AE",
    title: "The Fleet Archive",
    description: `All ${PRODUCTS.length} hand-assembled aviation shadow-box frames, across ${AIRLINE_COUNT} airlines.`,
    url: "/catalog",
  },
};

export default function CatalogPage() {
  return (
    <Suspense fallback={null}>
      <CatalogClient />
    </Suspense>
  );
}
