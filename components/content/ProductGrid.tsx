import Link from "next/link";
import { productAlt, type Product } from "@/data/products";
import { SITE } from "@/data/site";
import { ProductImage } from "@/components/ProductImage";

/** Product tiles for content pages. Same look as the catalogue, no filters. */
export function ProductGrid({ products, priority = false }: { products: Product[]; priority?: boolean }) {
  return (
    <div className="max-w-wide mx-auto flex flex-wrap justify-center gap-x-8 gap-y-14 md:gap-x-16 md:gap-y-20">
      {products.map((p, i) => (
        <Link
          key={p.slug}
          href={`/product/${p.slug}`}
          className="group block w-[calc(50%-1rem)] md:w-[calc(33.333%-2.7rem)]"
        >
          <ProductImage
            src={p.images[0]}
            alt={productAlt(p)}
            priority={priority && i < 2}
            className="transition-transform duration-500 ease-apple group-hover:scale-[1.04]"
            sizes="(min-width: 768px) 28vw, 46vw"
          />
          <div className="text-center mt-5">
            <h3 className="font-headline font-semibold text-md text-black">{p.name}</h3>
            <p className="font-body text-sm text-gray-600 mt-1">From {SITE.standardPriceAED} AED</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
