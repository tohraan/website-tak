"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { PRODUCTS } from "@/data/products";
import { Reveal } from "@/components/Reveal";
import type { MagicBentoItem } from "@/components/MagicBento";

const MagicBento = dynamic(() => import("@/components/MagicBento"), { ssr: false });

const HIGHLIGHT_SLUGS = [
  "emirates-a380",
  "etihad-a380",
  "british-airways-a380",
  "air-india-a350",
  "lufthansa-a380",
  "concorde",
];

const items: MagicBentoItem[] = HIGHLIGHT_SLUGS.map((slug) => {
  const product = PRODUCTS.find((p) => p.slug === slug)!;
  return {
    image: product.images[0],
    title: product.name,
    description: product.aircraft,
    label: product.airline,
    href: `/product/${product.slug}`,
  };
});

export function HighlightsBento() {
  const router = useRouter();

  return (
    <section className="bg-black px-margin-mobile md:px-margin-desktop py-16 md:py-[var(--spacing-section)]">
      <div className="max-w-[1280px] mx-auto">
        <Reveal className="mb-10 md:mb-14">
          <h2 className="font-headline font-semibold text-display-lg text-white">
            A closer look
          </h2>
          <p className="font-body text-gray-400 text-lg mt-2 max-w-lg">
            Six liveries, up close. Hover to explore, click to open.
          </p>
        </Reveal>

        <div className="flex justify-center">
          <MagicBento
            items={items}
            textAutoHide
            enableStars
            enableSpotlight
            enableBorderGlow
            enableTilt
            enableMagnetism
            clickEffect
            spotlightRadius={300}
            particleCount={10}
            onCardSelect={(item) => item.href && router.push(item.href)}
          />
        </div>
      </div>
    </section>
  );
}
