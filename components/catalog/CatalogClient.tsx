"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { PRODUCTS, type AirframeClass, type VariantId } from "@/data/products";
import { RevealGroup, RevealItem } from "@/components/Reveal";

const AIRLINES = Array.from(new Set(PRODUCTS.map((p) => p.airline)));
const CLASSES: { id: AirframeClass; label: string }[] = [
  { id: "wide-body", label: "Wide-Body" },
  { id: "narrow-body", label: "Narrow-Body" },
  { id: "heritage", label: "Heritage" },
];

export function CatalogClient() {
  const searchParams = useSearchParams();
  const initialClass = searchParams.get("class") as AirframeClass | null;
  const initialQuery = searchParams.get("q") ?? "";

  const [selectedAirlines, setSelectedAirlines] = useState<string[]>([]);
  const [selectedClass, setSelectedClass] = useState<AirframeClass | null>(
    initialClass && CLASSES.some((c) => c.id === initialClass) ? initialClass : null
  );
  const [customizationOnly, setCustomizationOnly] = useState(false);
  const [query, setQuery] = useState(initialQuery);

  function toggleAirline(airline: string) {
    setSelectedAirlines((prev) =>
      prev.includes(airline) ? prev.filter((a) => a !== airline) : [...prev, airline]
    );
  }

  function resetFilters() {
    setSelectedAirlines([]);
    setSelectedClass(null);
    setCustomizationOnly(false);
    setQuery("");
  }

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (selectedAirlines.length > 0 && !selectedAirlines.includes(p.airline)) {
        return false;
      }
      if (selectedClass && p.airframeClass !== selectedClass) return false;
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        const haystack = `${p.airline} ${p.aircraft} ${p.name}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [selectedAirlines, selectedClass, query]);

  return (
    <main className="flex flex-col md:flex-row min-h-screen pt-20">
      {/* Filter Sidebar */}
      <aside className="w-full md:w-72 bg-surface border-r border-outline-variant p-8 md:sticky md:top-20 md:h-[calc(100vh-80px)] md:overflow-y-auto custom-scrollbar opacity-90 hover:opacity-100 transition-opacity duration-300">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-headline text-sm text-on-surface uppercase tracking-widest">
            Filter The Fleet
          </h2>
          <span className="material-symbols-outlined text-primary scale-75">tune</span>
        </div>

        <div className="mb-10">
          <label className="font-headline text-[11px] text-on-surface-variant uppercase mb-4 block tracking-[0.2em]">
            Search
          </label>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="AIRLINE OR AIRCRAFT"
            className="w-full border border-outline-variant bg-transparent px-3 py-2 text-sm font-body placeholder:text-outline focus:border-primary outline-none transition-colors"
          />
        </div>

        <div className="mb-10">
          <label className="font-headline text-[11px] text-on-surface-variant uppercase mb-4 block tracking-[0.2em]">
            Carrier Fleet
          </label>
          <div className="space-y-3">
            {AIRLINES.map((airline) => (
              <label key={airline} className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={selectedAirlines.includes(airline)}
                  onChange={() => toggleAirline(airline)}
                  className="w-3 h-3 border border-outline rounded-none accent-primary"
                />
                <span className="font-body text-sm text-on-surface group-hover:text-primary transition-colors">
                  {airline}
                </span>
              </label>
            ))}
          </div>
        </div>

        <div className="mb-10">
          <label className="font-headline text-[11px] text-on-surface-variant uppercase mb-4 block tracking-[0.2em]">
            Airframe Class
          </label>
          <div className="flex flex-col gap-2">
            {CLASSES.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedClass((prev) => (prev === c.id ? null : c.id))}
                className={`text-left text-xs font-headline uppercase transition-all ${
                  selectedClass === c.id
                    ? "text-primary font-bold"
                    : "text-on-surface-variant hover:text-primary"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-10">
          <label className="flex items-center gap-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={customizationOnly}
              onChange={(e) => setCustomizationOnly(e.target.checked)}
              className="w-3 h-3 border border-outline rounded-none accent-primary"
            />
            <span className="font-body text-sm text-on-surface group-hover:text-primary transition-colors">
              Show customization pricing
            </span>
          </label>
        </div>

        <button
          onClick={resetFilters}
          className="w-full py-3 border border-outline-variant text-on-surface-variant font-headline text-[11px] uppercase hover:bg-on-surface hover:text-surface transition-colors tracking-widest"
        >
          Reset Filters
        </button>
      </aside>

      {/* Product Grid */}
      <section className="flex-1 p-margin-mobile md:p-margin-desktop bg-white">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h1 className="font-headline text-4xl md:text-5xl text-on-surface uppercase mb-2">
              The Fleet Archive
            </h1>
            <p className="font-body text-on-surface-variant max-w-xl opacity-80">
              Hand-assembled aviation shadow-box frames. Six aircraft, one
              standard — customize any of them.
            </p>
          </div>
          <div className="flex items-center gap-4 font-data-mono text-[11px] bg-surface-container-low px-4 py-2 border border-outline-variant w-fit">
            <span className="text-primary-container text-[8px]">●</span>
            <span className="uppercase tracking-widest">
              {filtered.length} AIRCRAFT {filtered.length === 1 ? "" : "AVAILABLE"}
            </span>
          </div>
        </div>

        {filtered.length > 0 ? (
          <RevealGroup className="masonry-grid" staggerMs={90}>
            {filtered.map((product) => (
              <RevealItem key={product.slug} className="masonry-item">
                <Link
                  href={`/product/${product.slug}`}
                  className="group relative overflow-hidden bg-surface-container block"
                >
                  <div className="relative w-full aspect-[4/5] overflow-hidden">
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-[1.5s] group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/70 transition-colors duration-500" />
                  </div>
                  <div className="absolute inset-0 z-10 flex flex-col justify-center items-center p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 text-center">
                    <span className="font-headline text-xs text-primary-container uppercase tracking-[0.3em] font-light mb-2">
                      {product.airline}
                    </span>
                    <h3 className="font-headline text-white uppercase text-lg mb-1">
                      {product.aircraft}
                    </h3>
                    <p className="font-data-mono text-[10px] text-surface-container-high mb-6">
                      20cm die-cast · Shadow-box frame
                    </p>
                    <span className="font-headline text-white text-sm tracking-widest border-b border-white/30 pb-1">
                      From 250 AED
                    </span>
                  </div>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        ) : (
          <div className="py-24 text-center text-on-surface-variant font-body">
            No aircraft match those filters.{" "}
            <button onClick={resetFilters} className="text-primary underline">
              Reset filters
            </button>
          </div>
        )}

        {/* Source screen fabricates extra "Restored Heritage" cards forever
            on infinite scroll. We only have 6 real products, so this is an
            honest end-of-fleet state instead of manufactured inventory. */}
        <div className="py-24 flex flex-col items-center justify-center border-t border-outline-variant/30 mt-16">
          <span className="material-symbols-outlined text-primary-container text-3xl mb-4">
            flight_takeoff
          </span>
          <p className="font-headline text-xs text-on-surface-variant uppercase tracking-[0.3em]">
            That&apos;s the whole fleet — {PRODUCTS.length} aircraft, hand-built to order
          </p>
        </div>
      </section>
    </main>
  );
}
