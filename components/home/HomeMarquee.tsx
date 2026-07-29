import Image from "next/image";
import Link from "next/link";
import { PRODUCTS } from "@/data/products";

function MarqueeSet({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <div className="flex gap-8 px-4" aria-hidden={ariaHidden}>
      {PRODUCTS.map((product) => (
        <Link
          key={product.slug}
          href={`/product/${product.slug}`}
          className="w-[300px] h-[400px] bg-surface-container group relative overflow-hidden flex-shrink-0"
        >
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
          />
          <div className="absolute bottom-0 p-4 bg-white/90 w-full font-headline text-xs uppercase">
            {product.name} — from 250 AED
          </div>
        </Link>
      ))}
    </div>
  );
}

export function HomeMarquee() {
  return (
    <section className="w-full bg-white overflow-hidden py-8 border-b border-surface-container">
      <div className="animate-marquee">
        <MarqueeSet />
        <MarqueeSet ariaHidden />
      </div>
    </section>
  );
}
