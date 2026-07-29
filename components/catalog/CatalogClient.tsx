"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { PRODUCTS, type AirframeClass } from "@/data/products";
import { RevealGroup, RevealItem } from "@/components/Reveal";
import { MaskReveal } from "@/lib/motion/MaskReveal";

const AIRLINES = Array.from(new Set(PRODUCTS.map((p) => p.airline)));
const CLASSES: { id: AirframeClass; label: string; blurb: string }[] = [
  {
    id: "wide-body",
    label: "Wide-Body",
    blurb: "The long-haul flagships — built for the big Gulf carriers.",
  },
  {
    id: "narrow-body",
    label: "Narrow-Body",
    blurb: "The workhorses — built for the short hop and the daily commute.",
  },
  {
    id: "heritage",
    label: "Heritage",
    blurb: "Supersonic history, now on your wall.",
  },
];

export function CatalogClient() {
  const searchParams = useSearchParams();
  const initialClass = searchParams.get("class") as AirframeClass | null;

  const [selectedAirlines, setSelectedAirlines] = useState<string[]>([]);
  const [selectedClass, setSelectedClass] = useState<AirframeClass | null>(
    initialClass && CLASSES.some((c) => c.id === initialClass) ? initialClass : null
  );

  function toggleAirline(airline: string) {
    setSelectedAirlines((prev) =>
      prev.includes(airline) ? prev.filter((a) => a !== airline) : [...prev, airline]
    );
  }

  function resetFilters() {
    setSelectedAirlines([]);
    setSelectedClass(null);
  }

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (selectedAirlines.length > 0 && !selectedAirlines.includes(p.airline)) return false;
      if (selectedClass && p.airframeClass !== selectedClass) return false;
      return true;
    });
  }, [selectedAirlines, selectedClass]);

  const activeClassInfo = CLASSES.find((c) => c.id === selectedClass);
  const hasFilters = selectedAirlines.length > 0 || selectedClass !== null;

  return (
    <main className="pt-24">
      {/* Editorial header */}
      <section className="px-margin-mobile md:px-margin-desktop py-16 md:py-24">
        <div className="max-w-[1280px] mx-auto">
          <MaskReveal>
            <h1 className="font-headline font-black text-display-2xl uppercase text-on-surface leading-[0.9]">
              The Fleet.
            </h1>
          </MaskReveal>
          <AnimatePresence mode="wait">
            <motion.p
              key={activeClassInfo?.id ?? "all"}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="font-body text-xl text-on-surface-variant max-w-xl mt-6"
            >
              {activeClassInfo?.blurb ??
                "Six hand-assembled aviation shadow-box frames. Customize the plaque, or take it as-is."}
            </motion.p>
          </AnimatePresence>
        </div>
      </section>

      {/* Filter bar */}
      <section className="px-margin-mobile md:px-margin-desktop sticky top-[65px] z-30 bg-background/90 backdrop-blur-md border-y border-outline-variant py-4">
        <div className="max-w-[1280px] mx-auto flex flex-wrap items-center gap-x-8 gap-y-3">
          <div className="flex flex-wrap gap-2">
            {CLASSES.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedClass((prev) => (prev === c.id ? null : c.id))}
                className={`px-4 py-1.5 font-headline text-xs uppercase tracking-widest border transition-colors ${
                  selectedClass === c.id
                    ? "bg-on-surface text-white border-on-surface"
                    : "border-outline-variant text-on-surface-variant hover:border-on-surface hover:text-on-surface"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
          <div className="w-px h-4 bg-outline-variant hidden sm:block" />
          <div className="flex flex-wrap gap-2">
            {AIRLINES.map((airline) => (
              <button
                key={airline}
                onClick={() => toggleAirline(airline)}
                className={`px-4 py-1.5 font-headline text-xs uppercase tracking-widest border transition-colors ${
                  selectedAirlines.includes(airline)
                    ? "bg-primary-container text-on-primary-container border-primary-container"
                    : "border-outline-variant text-on-surface-variant hover:border-on-surface hover:text-on-surface"
                }`}
              >
                {airline}
              </button>
            ))}
          </div>
          {hasFilters && (
            <button
              onClick={resetFilters}
              className="font-headline text-xs uppercase tracking-widest text-primary hover:underline ml-auto"
            >
              Reset
            </button>
          )}
        </div>
      </section>

      {/* Editorial asymmetric grid */}
      <section className="px-margin-mobile md:px-margin-desktop py-16 md:py-24">
        <div className="max-w-[1280px] mx-auto">
          {filtered.length > 0 ? (
            <RevealGroup className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8" staggerMs={100}>
              {filtered.map((product, i) => {
                const isFeatured = i % 3 === 0;
                return (
                  <RevealItem
                    key={product.slug}
                    className={isFeatured ? "md:col-span-2" : "md:col-span-1"}
                  >
                    <Link href={`/product/${product.slug}`} className="group relative block overflow-hidden">
                      <div
                        className={`relative bg-surface-container overflow-hidden ${
                          isFeatured ? "aspect-[16/9]" : "aspect-[4/5]"
                        }`}
                      >
                        <Image
                          src={product.images[0]}
                          alt={product.name}
                          fill
                          className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
                          sizes={isFeatured ? "100vw" : "50vw"}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      </div>
                      <div className="flex items-end justify-between mt-4">
                        <div>
                          <span className="font-headline text-xs uppercase tracking-widest text-primary block mb-1">
                            {product.airline}
                          </span>
                          <h3
                            className={`font-headline font-bold uppercase text-on-surface ${
                              isFeatured ? "text-3xl md:text-4xl" : "text-xl"
                            }`}
                          >
                            {product.aircraft}
                          </h3>
                        </div>
                        <span className="font-data-mono text-sm text-on-surface-variant whitespace-nowrap">
                          From 250 AED
                        </span>
                      </div>
                    </Link>
                  </RevealItem>
                );
              })}
            </RevealGroup>
          ) : (
            <div className="py-24 text-center text-on-surface-variant font-body">
              No aircraft match those filters.{" "}
              <button onClick={resetFilters} className="text-primary underline">
                Reset filters
              </button>
            </div>
          )}

          <div className="py-20 flex flex-col items-center justify-center border-t border-outline-variant/30 mt-16 text-center">
            <span className="material-symbols-outlined text-primary-container text-3xl mb-4">
              flight_takeoff
            </span>
            <p className="font-headline text-xs text-on-surface-variant uppercase tracking-[0.3em]">
              That&apos;s the whole fleet — {PRODUCTS.length} aircraft, hand-built to order
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
