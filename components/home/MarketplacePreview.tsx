import Link from "next/link";
import { PRODUCTS } from "@/data/products";
import { ProductImage } from "@/components/ProductImage";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";

// One frame per livery — nine aircraft, nine airlines. The full 29-design
// catalog lives at /catalog; showing all of them here would mean 29 thumbnails
// the size of postage stamps, which is exactly what this section used to be.
const ONE_PER_AIRLINE = Array.from(
  new Map(PRODUCTS.map((p) => [p.airline, p])).values()
);

export function MarketplacePreview() {
  return (
    <section className="scene bg-white px-margin-mobile md:px-margin-desktop py-24 md:py-[calc(var(--spacing-section)*1.3)]">
      <div className="max-w-[1280px] mx-auto">
        <Reveal className="text-center mb-16 md:mb-24">
          <p className="eyebrow font-headline">The collection</p>
          <h2 className="font-headline font-semibold text-display-2xl text-black mt-4 max-w-[16ch] mx-auto">
            Nine liveries. {PRODUCTS.length} designs.
          </h2>
        </Reveal>

        <RevealGroup
          className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-16 md:gap-x-16 md:gap-y-24"
          staggerMs={80}
        >
          {ONE_PER_AIRLINE.map((product) => (
            <RevealItem key={product.slug}>
              <Link href={`/product/${product.slug}`} className="group block">
                <ProductImage
                  src={product.images[0]}
                  alt={product.name}
                  className="transition-transform duration-500 ease-apple group-hover:scale-[1.03]"
                  sizes="(min-width: 768px) 30vw, 46vw"
                />
                <div className="text-center mt-6">
                  <h3 className="font-headline font-medium text-black">
                    {product.airline}
                  </h3>
                  <p className="font-body text-sm text-gray-500 mt-1">
                    {product.aircraft}
                  </p>
                </div>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="text-center mt-20 md:mt-28">
          <Link href="/catalog" className="link-quiet font-headline">
            View all {PRODUCTS.length} designs
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
