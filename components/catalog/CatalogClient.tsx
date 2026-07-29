"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { PRODUCTS, type AirframeClass } from "@/data/products";
import { ProductImage } from "@/components/ProductImage";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";

const AIRLINES = Array.from(new Set(PRODUCTS.map((p) => p.airline)));
const CLASSES: { id: AirframeClass; label: string }[] = [
  { id: "wide-body", label: "Wide-Body" },
  { id: "narrow-body", label: "Narrow-Body" },
  { id: "heritage", label: "Heritage" },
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

  const hasFilters = selectedAirlines.length > 0 || selectedClass !== null;

  return (
    <main className="pt-24 pb-20">
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop">
        <Reveal className="mb-10 md:mb-12">
          <h1 className="font-headline font-semibold text-display-lg text-black">
            The Collection
          </h1>
          <p className="font-body text-gray-600 text-lg mt-2">
            Hand-assembled aviation shadow-box frames. Customize the plaque,
            or take it as-is.
          </p>
        </Reveal>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-10 md:mb-12 pb-6 border-b border-gray-200">
          {CLASSES.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedClass((prev) => (prev === c.id ? null : c.id))}
              className={`px-4 py-2 font-headline text-sm border transition-colors ${
                selectedClass === c.id
                  ? "border-black bg-black text-white"
                  : "border-gray-300 text-black hover:border-black"
              }`}
            >
              {c.label}
            </button>
          ))}
          <span className="w-px h-5 bg-gray-200 mx-1 hidden sm:block" />
          {AIRLINES.map((airline) => (
            <button
              key={airline}
              onClick={() => toggleAirline(airline)}
              className={`px-4 py-2 font-headline text-sm border transition-colors ${
                selectedAirlines.includes(airline)
                  ? "border-black bg-black text-white"
                  : "border-gray-300 text-black hover:border-black"
              }`}
            >
              {airline}
            </button>
          ))}
          {hasFilters && (
            <button
              onClick={resetFilters}
              className="font-headline text-sm text-gray-600 hover:text-black ml-auto"
            >
              Reset
            </button>
          )}
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <RevealGroup
            className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-10 md:gap-x-8 md:gap-y-12"
            staggerMs={70}
          >
            {filtered.map((product) => (
              <RevealItem key={product.slug}>
                <Link href={`/product/${product.slug}`} className="group block">
                  <ProductImage
                    src={product.images[0]}
                    alt={product.name}
                    className="mb-4 transition-opacity group-hover:opacity-80"
                    sizes="(min-width: 768px) 33vw, 50vw"
                  />
                  <h3 className="font-headline font-medium text-black">{product.name}</h3>
                  <p className="font-body text-sm text-gray-600 mt-0.5">{product.aircraft}</p>
                  <p className="font-headline text-black mt-2">From 250 AED</p>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        ) : (
          <div className="py-24 text-center text-gray-600 font-body">
            No aircraft match those filters.{" "}
            <button onClick={resetFilters} className="text-black underline">
              Reset filters
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
