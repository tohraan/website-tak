import Link from "next/link";
import { PRODUCTS } from "@/data/products";
import { ProductImage } from "@/components/ProductImage";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";

const FEATURED_SLUGS = ["emirates-a380", "etihad-a380", "concorde"];
const featured = FEATURED_SLUGS.map((slug) => PRODUCTS.find((p) => p.slug === slug)!);

export function FeaturedCollection() {
  return (
    <section className="bg-white px-margin-mobile md:px-margin-desktop py-16 md:py-[var(--spacing-section)]">
      <div className="max-w-[1280px] mx-auto">
        <Reveal className="flex items-end justify-between mb-10 md:mb-14">
          <h2 className="font-headline font-semibold text-display-lg text-black">
            Featured
          </h2>
          <Link
            href="/catalog"
            className="link-underline font-headline text-sm text-black hidden sm:inline-block"
          >
            View all
          </Link>
        </Reveal>

        <RevealGroup className="grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-10" staggerMs={90}>
          {featured.map((product) => (
            <RevealItem key={product.slug}>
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
    </section>
  );
}
