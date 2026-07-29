import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/data/products";
import { MaskReveal } from "@/lib/motion/MaskReveal";

export function ProductHero({ product }: { product: Product }) {
  return (
    <section className="relative min-h-[70svh] md:min-h-[85svh] w-full overflow-hidden bg-on-background">
      <Image
        src={product.images[0]}
        alt={product.name}
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/40" />

      <div className="relative z-10 min-h-[70svh] md:min-h-[85svh] flex flex-col justify-between px-margin-mobile md:px-margin-desktop pt-24 md:pt-28 pb-10 md:pb-14">
        <div className="flex items-center gap-2 text-white/60 font-headline text-xs uppercase tracking-widest">
          <Link href="/catalog" className="hover:text-white transition-colors">
            Collection
          </Link>
          <span className="material-symbols-outlined text-[12px]">chevron_right</span>
          <span className="text-white">{product.name}</span>
        </div>

        <div>
          <span className="font-headline text-eyebrow uppercase tracking-[0.3em] text-primary-container mb-4 block">
            {product.airline}
          </span>
          <MaskReveal>
            <h1 className="font-headline font-black uppercase text-white leading-[0.92] text-[10vw] md:text-[7vw] lg:text-[5.5vw]">
              {product.aircraft}
            </h1>
          </MaskReveal>
        </div>
      </div>
    </section>
  );
}
