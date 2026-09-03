"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import { PRODUCTS, type AirframeClass } from "@/data/products";
import { ProductImage } from "@/components/ProductImage";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";

const OptionWheel = dynamic(() => import("@/components/OptionWheel"), { ssr: false });

const AIRLINES = Array.from(new Set(PRODUCTS.map((p) => p.airline)));
const AIRLINE_WHEEL_ITEMS = ["All Airlines", ...AIRLINES];
const CLASSES: { id: AirframeClass; label: string }[] = [
  { id: "wide-body", label: "Wide-Body" },
  { id: "narrow-body", label: "Narrow-Body" },
  { id: "heritage", label: "Heritage" },
];

export function CatalogClient() {
  const searchParams = useSearchParams();
  const initialClass = searchParams.get("class") as AirframeClass | null;

  const [airlineWheelIndex, setAirlineWheelIndex] = useState(0);
  const [selectedClass, setSelectedClass] = useState<AirframeClass | null>(
    initialClass && CLASSES.some((c) => c.id === initialClass) ? initialClass : null
  );

  const selectedAirline = airlineWheelIndex === 0 ? null : AIRLINE_WHEEL_ITEMS[airlineWheelIndex];

  function resetFilters() {
    setAirlineWheelIndex(0);
    setSelectedClass(null);
  }

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (selectedAirline && p.airline !== selectedAirline) return false;
      if (selectedClass && p.airframeClass !== selectedClass) return false;
      return true;
    });
  }, [selectedAirline, selectedClass]);

  const hasFilters = selectedAirline !== null || selectedClass !== null;

  return (
    <main className="ground-mist">
      {/* Editorial masthead — the collection announces itself before it lists. */}
      <div className="px-margin-mobile md:px-margin-desktop pt-40 md:pt-48 pb-20 md:pb-28 text-center">
        <Reveal>
          <p className="eyebrow font-headline">The collection</p>
          <h1 className="font-headline font-semibold text-display-2xl text-black mt-4 max-w-[14ch] mx-auto">
            Every livery we frame.
          </h1>
          <p className="font-body text-lg text-gray-600 mt-6 max-w-[52ch] mx-auto">
            {PRODUCTS.length} designs across {AIRLINES.length} airlines. Take one as it is,
            or put your own words on the plaque.
          </p>
        </Reveal>
      </div>

      <div className="bg-white pb-28 md:pb-40">
        {/* Filters: type, not chrome. No boxes, no pills — just the words,
            with the live one in ink and the rest stepped back. */}
        <div className="px-margin-mobile md:px-margin-desktop pt-12 md:pt-14">
          <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row md:items-center justify-center gap-6 md:gap-12">
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
              <span className="eyebrow font-headline">Airframe</span>
              <button
                onClick={() => setSelectedClass(null)}
                className={`font-headline text-lg transition-colors duration-300 ease-apple ${
                  selectedClass === null ? "text-black" : "text-gray-400 hover:text-black"
                }`}
              >
                All
              </button>
              {CLASSES.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setSelectedClass((prev) => (prev === c.id ? null : c.id))}
                  className={`font-headline text-lg transition-colors duration-300 ease-apple ${
                    selectedClass === c.id ? "text-black" : "text-gray-400 hover:text-black"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <div className="hidden md:block w-px h-8 bg-gray-200" />

            <div className="flex items-center justify-center gap-6">
              <span className="eyebrow font-headline shrink-0">Airline</span>
              <div className="relative h-20 w-52 overflow-hidden">
                <OptionWheel
                  items={AIRLINE_WHEEL_ITEMS}
                  defaultSelected={airlineWheelIndex}
                  onChange={(index) => setAirlineWheelIndex(index)}
                  side="left"
                  textColor="#c7c7cc"
                  activeColor="#1d1d1f"
                  fontSize={1.05}
                  spacing={1.4}
                  inset={0}
                  tilt={6}
                />
              </div>
            </div>
          </div>

          <div className="h-6 text-center mt-6">
            {hasFilters && (
              <button
                onClick={resetFilters}
                className="font-body text-sm text-gray-500 hover:text-black transition-colors"
              >
                {filtered.length} of {PRODUCTS.length} · Clear filters
              </button>
            )}
          </div>
        </div>

        {/* The grid: objects on the page, not pictures in boxes. */}
        <div className="px-margin-mobile md:px-margin-desktop mt-10 md:mt-16">
          {filtered.length > 0 ? (
            <RevealGroup
              className="max-w-[1280px] mx-auto grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-16 md:gap-x-16 md:gap-y-28"
              staggerMs={70}
            >
              {filtered.map((product) => (
                <RevealItem key={product.slug}>
                  <Link href={`/product/${product.slug}`} className="group block">
                    <div
                      className="rounded-3xl transition-colors duration-500 ease-apple group-hover:[background:radial-gradient(ellipse_60%_50%_at_50%_50%,var(--tint)_0%,transparent_70%)]"
                      style={{ "--tint": `${product.accent}1f` } as React.CSSProperties}
                    >
                      <ProductImage
                        src={product.images[0]}
                        alt={product.name}
                        className="transition-transform duration-500 ease-apple group-hover:scale-[1.04]"
                        sizes="(min-width: 768px) 30vw, 46vw"
                      />
                    </div>
                    <div className="text-center mt-6">
                      <h3 className="font-headline font-medium text-black">{product.name}</h3>
                      <p className="font-body text-sm text-gray-500 mt-1">{product.aircraft}</p>
                      <p className="font-body text-sm text-gray-600 mt-3">From 250 AED</p>
                    </div>
                  </Link>
                </RevealItem>
              ))}
            </RevealGroup>
          ) : (
            <div className="py-32 text-center">
              <p className="font-headline text-display-md text-black">
                Nothing matches those filters.
              </p>
              <button
                onClick={resetFilters}
                className="link-quiet font-headline mt-6 mx-auto"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
