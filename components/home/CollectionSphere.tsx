"use client";

import dynamic from "next/dynamic";
import { PRODUCTS } from "@/data/products";
import { Reveal } from "@/components/Reveal";

const InfiniteMenu = dynamic(() => import("@/components/InfiniteMenu"), {
  ssr: false,
});

const menuItems = PRODUCTS.flatMap((product) =>
  product.images.slice(0, 3).map((image) => ({
    image,
    link: `/product/${product.slug}`,
    title: product.name,
    description: product.aircraft,
  }))
);

export function CollectionSphere() {
  return (
    <section className="bg-white px-margin-mobile md:px-margin-desktop py-16 md:py-[var(--spacing-section)]">
      <div className="max-w-[1280px] mx-auto">
        <Reveal className="mb-10 md:mb-14">
          <h2 className="font-headline font-semibold text-display-lg text-black">
            Every livery we&apos;ve framed
          </h2>
          <p className="font-body text-gray-600 text-lg mt-2 max-w-lg">
            Drag to explore. Click an aircraft to jump straight to it.
          </p>
        </Reveal>

        <div className="relative w-full h-[70vh] md:h-[80vh] bg-gray-50">
          <InfiniteMenu items={menuItems} autoRotate={false} />
        </div>
      </div>
    </section>
  );
}
