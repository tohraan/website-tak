import Image from "next/image";
import Link from "next/link";
import { PRODUCTS } from "@/data/products";
import { Reveal } from "@/components/Reveal";

const featured = PRODUCTS.find((p) => p.slug === "concorde")!;

export function HomeBento() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div className="max-w-xl">
            <h2 className="font-headline text-3xl uppercase mb-4">
              The Collection
            </h2>
            <p className="text-secondary">
              Pick your aircraft. Customize the plaque, or take it as-is.
            </p>
          </div>
          <Link
            href="/catalog"
            className="text-primary font-bold uppercase tracking-widest flex items-center gap-2 group"
          >
            View All
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
              arrow_forward
            </span>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter h-auto md:h-[700px]">
          <Reveal scale className="md:col-span-8 group relative overflow-hidden bg-on-surface">
            <div className="relative w-full h-full min-h-[400px]">
              <Image
                src={featured.images[0]}
                alt={featured.name}
                fill
                className="object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
            <div className="absolute bottom-0 left-0 p-6 md:p-10 text-white w-full">
              <span className="text-primary font-headline text-sm uppercase mb-2 block">
                Heritage
              </span>
              <h3 className="font-headline text-3xl md:text-4xl uppercase mb-4">
                {featured.name}
              </h3>
              <p className="max-w-md mb-6 text-surface-variant">
                {featured.blurb}
              </p>
              <Link
                href={`/product/${featured.slug}`}
                className="inline-block yellow-gradient text-on-primary-fixed px-6 py-3 font-headline text-sm uppercase font-bold"
              >
                View Piece
              </Link>
            </div>
          </Reveal>
          <div className="md:col-span-4 grid grid-rows-2 gap-gutter">
            <Reveal scale delay={0.1} className="h-full">
              <Link
                href="/catalog?class=wide-body"
                className="group relative overflow-hidden bg-surface-container block h-full min-h-[190px]"
              >
                <Image
                  src="/images/emirates/emirates-a380-1.jpeg"
                  alt="Wide-body fleet"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full bg-gradient-to-t from-white to-transparent">
                  <h4 className="font-headline text-xl uppercase text-on-surface">
                    Wide-Body Fleet
                  </h4>
                  <span className="text-primary font-bold text-xs uppercase tracking-tighter">
                    Emirates, Etihad &amp; Saudia
                  </span>
                </div>
              </Link>
            </Reveal>
            <Reveal scale delay={0.2} className="h-full">
              <Link
                href="/catalog?class=narrow-body"
                className="group relative overflow-hidden bg-surface-container block h-full min-h-[190px]"
              >
                <Image
                  src="/images/flydubai/flydubai-737max-1.jpeg"
                  alt="Narrow-body fleet"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full bg-gradient-to-t from-white to-transparent">
                  <h4 className="font-headline text-xl uppercase text-on-surface">
                    Narrow-Body Fleet
                  </h4>
                  <span className="text-primary font-bold text-xs uppercase tracking-tighter">
                    Air Arabia &amp; flydubai
                  </span>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
