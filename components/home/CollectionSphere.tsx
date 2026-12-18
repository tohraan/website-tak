"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { PRODUCTS } from "@/data/products";
import { Reveal } from "@/components/Reveal";

const InfiniteMenu = dynamic(() => import("@/components/InfiniteMenu"), {
  ssr: false,
});

const menuItems = PRODUCTS.flatMap((product) =>
  product.images.slice(0, 3).map((image) => ({
    // Resized by Next. The sphere paints each piece about 340px wide, and the
    // originals are around 1 MB each, which made the homepage 29 MB.
    image: `/_next/image?url=${encodeURIComponent(image)}&w=384&q=75`,
    link: `/product/${product.slug}`,
    title: product.name,
    description: product.aircraft,
  }))
);

/**
 * Edge to edge, floor to ceiling. The sphere used to sit in a grey box inside
 * a 1280px column; here it is the whole screen and the type floats over it.
 *
 * Kept on a light ground on purpose: InfiniteMenu clears its WebGL canvas to
 * white and draws each item on a white disc, so an ink section behind it would
 * be painted over anyway.
 */
export function CollectionSphere() {
  const ref = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false);

  // Start loading one screen early, so visitors who never scroll this far do
  // not pay for it and those who do never see it empty.
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "100% 0px" }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="scene bg-white h-[100svh] min-h-[620px]">
      <div className="absolute inset-0">
        {near && <InfiniteMenu items={menuItems} autoRotate={false} />}
      </div>

      <Reveal className="relative z-10 pointer-events-none text-center pt-24 md:pt-28 px-margin-mobile">
        <p className="eyebrow font-headline">Every livery</p>
        <h2 className="font-headline font-semibold text-display-lg text-black mt-4">
          Drag to explore.
        </h2>
      </Reveal>
    </section>
  );
}
