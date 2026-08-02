import Link from "next/link";
import { PRODUCTS } from "@/data/products";
import { ProductImage } from "@/components/ProductImage";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";

export function MarketplacePreview() {
  return (
    <section className="bg-gray-50 px-margin-mobile md:px-margin-desktop py-16 md:py-[var(--spacing-section)]">
      <div className="max-w-[1280px] mx-auto">
        <Reveal className="text-center mb-10 md:mb-14">
          <h2 className="font-headline font-semibold text-display-lg text-black">
            The full collection
          </h2>
          <p className="font-body text-gray-600 text-lg mt-3">
            {PRODUCTS.length} designs across nine liveries. Customize any of them.
          </p>
        </Reveal>

        <RevealGroup
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6"
          staggerMs={60}
        >
          {PRODUCTS.map((product) => (
            <RevealItem key={product.slug}>
              <Link href={`/product/${product.slug}`} className="group block">
                <ProductImage
                  src={product.images[0]}
                  alt={product.name}
                  className="mb-3 transition-opacity group-hover:opacity-80"
                  sizes="(min-width: 1024px) 16vw, (min-width: 768px) 33vw, 50vw"
                />
                <h3 className="font-headline font-medium text-black text-sm">
                  {product.name}
                </h3>
                <p className="font-data-mono text-sm text-gray-600">250 AED</p>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="text-center mt-10 md:mt-14">
          <Link
            href="/catalog"
            className="inline-block border border-black text-black px-8 py-4 font-headline text-sm font-semibold tracking-wide hover:bg-black hover:text-white transition-colors"
          >
            Browse the Marketplace
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
