"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { PRODUCTS, productAlt, type AirframeClass } from "@/data/products";
import { SITE } from "@/data/site";
import { ProductImage } from "@/components/ProductImage";
import { RevealGroup, RevealItem } from "@/components/Reveal";

const AIRLINES = Array.from(new Set(PRODUCTS.map((p) => p.airline)));
const CLASSES: { id: AirframeClass; label: string }[] = [
  { id: "wide-body", label: "Wide-Body" },
  { id: "narrow-body", label: "Narrow-Body" },
  { id: "heritage", label: "Heritage" },
];

export function CatalogClient() {
  const [selectedAirline, setSelectedAirline] = useState<string | null>(null);
  const [selectedClass, setSelectedClass] = useState<AirframeClass | null>(null);

  // Read `?class=` after mount rather than with `useSearchParams`. That hook
  // makes the whole grid client-only, so the server sent an empty shop: no
  // products for crawlers, and a large layout shift for everyone else.
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("class");
    const match = CLASSES.find((c) => c.id === wanted);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-off sync from the URL, which the server cannot see
    if (match) setSelectedClass(match.id);
  }, []);

  function resetFilters() {
    setSelectedAirline(null);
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
    <div className="ground-mist">
      {/* Editorial masthead — the collection announces itself before it lists. */}
      <div className="px-margin-mobile md:px-margin-desktop pt-40 md:pt-48 pb-20 md:pb-28 text-center">
        {/* No reveal here: hiding this until JavaScript ran made it the slowest
            thing on the page to appear. */}
        <div>
          <p className="eyebrow font-headline">The collection</p>
          <h1 className="font-headline font-semibold text-display-2xl text-black mt-4 max-w-[14ch] mx-auto">
            Every livery we frame.
          </h1>
          <p className="font-body text-lg text-gray-600 mt-6 max-w-[52ch] mx-auto">
            {PRODUCTS.length} framed aircraft models across {AIRLINES.length} liveries. Take one
            as it is, or put your own words on the plaque.
          </p>
        </div>
      </div>

      <div className="bg-white pb-28 md:pb-40">
        {/* Filters. Apple filters a store grid with rows of pill chips — a
            hairline outline when off, ink fill when on — not with a control
            of its own invention. The airline row previously ran through a 3D
            option wheel; it read as a broken widget rather than as a filter,
            and nothing on apple.com looks remotely like it. */}
        <div className="px-margin-mobile md:px-margin-desktop pt-12 md:pt-14">
          <div className="max-w-body mx-auto flex flex-col items-center gap-4">
            <div
              role="group"
              aria-label="Filter by airframe"
              className="flex flex-wrap items-center justify-center gap-2"
            >
              <button
                type="button"
                className="chip"
                aria-pressed={selectedClass === null}
                onClick={() => setSelectedClass(null)}
              >
                All airframes
              </button>
              {CLASSES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className="chip"
                  aria-pressed={selectedClass === c.id}
                  onClick={() => setSelectedClass((prev) => (prev === c.id ? null : c.id))}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <div
              role="group"
              aria-label="Filter by airline"
              className="flex flex-wrap items-center justify-center gap-2"
            >
              <button
                type="button"
                className="chip"
                aria-pressed={selectedAirline === null}
                onClick={() => setSelectedAirline(null)}
              >
                All airlines
              </button>
              {AIRLINES.map((airline) => (
                <button
                  key={airline}
                  type="button"
                  className="chip"
                  aria-pressed={selectedAirline === airline}
                  onClick={() =>
                    setSelectedAirline((prev) => (prev === airline ? null : airline))
                  }
                >
                  {airline}
                </button>
              ))}
            </div>
          </div>

          <div className="h-6 text-center mt-6">
            {hasFilters && (
              <button
                onClick={resetFilters}
                className="font-body text-sm text-gray-600 hover:text-black transition-colors"
              >
                {filtered.length} of {PRODUCTS.length} · Clear filters
              </button>
            )}
          </div>
        </div>

        {/* The grid: objects on the page, not pictures in boxes. */}
        <div className="px-margin-mobile md:px-margin-desktop mt-10 md:mt-16">
          <h2 className="sr-only">Frames</h2>
          {filtered.length > 0 ? (
            <RevealGroup
              className="max-w-wide mx-auto grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-16 md:gap-x-16 md:gap-y-28"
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
                        alt={productAlt(product)}
                        className="transition-transform duration-500 ease-apple group-hover:scale-[1.04]"
                        sizes="(min-width: 768px) 30vw, 46vw"
                      />
                    </div>
                    {/* Apple's store tile sets the product name at 19px
                        semibold and the price at body size below it — the
                        name is the only thing in the tile with weight. */}
                    <div className="text-center mt-6">
                      <h3 className="font-headline font-semibold text-md text-black">
                        {product.name}
                      </h3>
                      <p className="font-body text-sm text-gray-500 mt-1">{product.aircraft}</p>
                      <p className="font-body text-base text-gray-900 mt-3">From {SITE.standardPriceAED} AED</p>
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
    </div>
  );
}
