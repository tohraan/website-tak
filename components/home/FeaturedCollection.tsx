"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { PRODUCTS } from "@/data/products";
import { ProductImage } from "@/components/ProductImage";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";
import { Icon } from "@/components/Icon";

export function FeaturedCollection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const updateScrollState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setCanScrollPrev(track.scrollLeft > 8);
    setCanScrollNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 8);
  }, []);

  useEffect(() => {
    updateScrollState();
    const track = trackRef.current;
    if (!track) return;
    track.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      track.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState]);

  function scrollByCard(direction: 1 | -1) {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>("[data-card]");
    const step = card ? card.offsetWidth + 32 : track.clientWidth * 0.8;
    track.scrollBy({ left: direction * step, behavior: "smooth" });
  }

  return (
    <section className="bg-white px-margin-mobile md:px-margin-desktop py-16 md:py-[var(--spacing-section)]">
      <div className="max-w-[1280px] mx-auto">
        <Reveal className="flex items-end justify-between mb-10 md:mb-14">
          <h2 className="font-headline font-semibold text-display-lg text-black">
            Featured
          </h2>
          <div className="flex items-center gap-4">
            <Link
              href="/catalog"
              className="link-underline font-headline text-sm text-black hidden sm:inline-block"
            >
              View all
            </Link>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                disabled={!canScrollPrev}
                aria-label="Previous frames"
                className="w-10 h-10 flex items-center justify-center border border-black/20 text-black transition-colors hover:bg-black hover:text-white disabled:opacity-30 disabled:pointer-events-none"
              >
                <Icon name="arrow_forward" size={16} className="rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                disabled={!canScrollNext}
                aria-label="Next frames"
                className="w-10 h-10 flex items-center justify-center border border-black/20 text-black transition-colors hover:bg-black hover:text-white disabled:opacity-30 disabled:pointer-events-none"
              >
                <Icon name="arrow_forward" size={16} />
              </button>
            </div>
          </div>
        </Reveal>

        <div className="relative">
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-10 md:w-24 bg-gradient-to-r from-white to-transparent transition-opacity duration-300 ${
              canScrollPrev ? "opacity-100" : "opacity-0"
            }`}
          />
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-10 md:w-24 bg-gradient-to-l from-white to-transparent transition-opacity duration-300 ${
              canScrollNext ? "opacity-100" : "opacity-0"
            }`}
          />

          <RevealGroup
            ref={trackRef}
            className="flex gap-8 md:gap-10 overflow-x-auto overscroll-x-contain no-scrollbar snap-x snap-mandatory -mx-margin-mobile px-margin-mobile md:mx-0 md:px-0"
            staggerMs={90}
          >
            {PRODUCTS.map((product) => (
              <RevealItem
                key={product.slug}
                data-card
                className="shrink-0 w-[78vw] sm:w-[320px] max-w-[340px] snap-start"
              >
                <Link href={`/product/${product.slug}`} className="group block">
                  <ProductImage
                    src={product.images[0]}
                    alt={product.name}
                    className="mb-4 transition-opacity group-hover:opacity-80"
                  />
                  <h3 className="font-headline font-medium text-black text-lg">
                    {product.name}
                  </h3>
                  <p className="font-body text-sm text-gray-600 mt-0.5">
                    {product.aircraft}
                  </p>
                  <p className="font-headline text-black mt-2">From 250 AED</p>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
