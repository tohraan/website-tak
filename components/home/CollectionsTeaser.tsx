import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";

const TILES = [
  {
    href: "/catalog?class=wide-body",
    image: "/images/emirates/emirates-a380-1.jpeg",
    title: "Wide-Body",
    sub: "Emirates, Etihad & Saudia",
  },
  {
    href: "/catalog?class=narrow-body",
    image: "/images/flydubai/flydubai-737max-1.jpeg",
    title: "Narrow-Body",
    sub: "Air Arabia & flydubai",
  },
  {
    href: "/catalog?class=heritage",
    image: "/images/concorde/concorde-1.jpeg",
    title: "Heritage",
    sub: "Concorde",
  },
];

export function CollectionsTeaser() {
  return (
    <section className="bg-background py-24 md:py-[var(--spacing-section)] px-margin-mobile md:px-margin-desktop">
      <div className="max-w-[1280px] mx-auto">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <h2 className="font-headline font-black text-display-lg uppercase text-on-surface leading-none">
            Browse by fleet.
          </h2>
          <Link
            href="/catalog"
            className="link-underline font-headline text-sm uppercase tracking-widest text-on-surface"
          >
            View Full Collection →
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {TILES.map((tile, i) => (
            <Reveal key={tile.href} delay={i * 0.08} className="group">
              <Link href={tile.href} className="relative block aspect-[3/4] overflow-hidden">
                <Image
                  src={tile.image}
                  alt={tile.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0" />
                <div className="absolute bottom-0 left-0 p-6">
                  <h3 className="font-headline font-bold text-2xl uppercase text-white">
                    {tile.title}
                  </h3>
                  <span className="font-body text-sm text-white/70">{tile.sub}</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
