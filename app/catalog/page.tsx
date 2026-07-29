import { Suspense } from "react";
import type { Metadata } from "next";
import { CatalogClient } from "@/components/catalog/CatalogClient";

export const metadata: Metadata = {
  title: "The Fleet Archive | The Aviator's Keep",
  description:
    "Six hand-assembled aviation shadow-box frames. Customize the plaque, or take it as-is.",
};

export default function CatalogPage() {
  return (
    <Suspense fallback={null}>
      <CatalogClient />
    </Suspense>
  );
}
