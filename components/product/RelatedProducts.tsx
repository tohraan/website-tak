import Image from "next/image";
import Link from "next/link";
import { PRODUCTS, type Product } from "@/data/products";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";

export function RelatedProducts({ current }: { current: Product }) {
  const related = PRODUCTS.filter((p) => p.slug !== current.slug).slice(0, 3);

  return (
    <section className="bg-background px-margin-mobile md:px-margin-desktop py-20 md:py-32">
      <div className="max-w-[1280px] mx-auto">
        <Reveal className="flex items-end justify-between mb-12">
          <h2 className="font-headline font-black text-display-md uppercase text-on-surface leading-none">
            More from the fleet.
          </h2>
          <Link
            href="/catalog"
            className="link-underline font-headline text-sm uppercase tracking-widest text-on-surface hidden sm:inline-block"
          >
            View All →
          </Link>
        </Reveal>

        <RevealGroup className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {related.map((product) => (
            <RevealItem key={product.slug}>
              <Link href={`/product/${product.slug}`} className="group block">
                <div className="relative aspect-square bg-surface-container overflow-hidden mb-4">
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <span className="font-headline text-xs uppercase tracking-widest text-primary block mb-1">
                  {product.airline}
                </span>
                <h3 className="font-headline text-lg uppercase text-on-surface">
                  {product.aircraft}
                </h3>
                <span className="font-data-mono text-sm text-on-surface-variant">From 250 AED</span>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
