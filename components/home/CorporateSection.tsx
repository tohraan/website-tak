import Link from "next/link";
import Image from "next/image";
import { getProduct } from "@/data/products";
import { Reveal } from "@/components/Reveal";

const PIECES = [
  "british-airways-a380-navy",
  "lufthansa-a380-gold",
  "air-india-a350-purple",
].map((slug) => getProduct(slug)!);

/**
 * Volume, shown rather than stated: three frames overlapping in depth on an
 * ink ground, with the type held to one line. The old version of this section
 * was a thin black strip with a headline and a button.
 */
export function CorporateSection() {
  return (
    <section data-scheme="dark" className="scene ground-ink min-h-[80svh] flex flex-col items-center justify-center section-rhythm-tight">
      <Reveal className="text-center px-margin-mobile md:px-margin-desktop">
        <p className="eyebrow eyebrow-on-dark font-headline">Corporate</p>
        <h2 className="font-headline font-semibold text-display-xl text-white mt-4 max-w-[18ch] mx-auto">
          Recognition programs, at volume.
        </h2>
        <p className="font-body text-lg text-gray-400 mt-5 max-w-[48ch] mx-auto">
          Retirement pieces, crew awards, partner gifts — the same hand-built
          standard, sized to your organization.
        </p>
      </Reveal>

      {/* Three pieces overlapping in depth rather than three cards in a row. */}
      <Reveal
        scale
        className="relative w-full max-w-[1100px] h-[36svh] md:h-[44svh] mt-12 md:mt-16 px-margin-mobile"
      >
        {PIECES.map((product, i) => {
          const offset = [
            "md:-translate-x-[46%] md:translate-y-[6%] md:scale-[0.78]",
            "z-10",
            "md:translate-x-[46%] md:translate-y-[6%] md:scale-[0.78]",
          ][i];
          const depth = ["opacity-55", "opacity-100", "opacity-55"][i];
          return (
            <div
              key={product.slug}
              className={`absolute inset-0 transition-transform duration-500 ease-apple ${offset} ${depth} ${
                i === 1 ? "" : "hidden md:block"
              }`}
            >
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                sizes="(min-width: 768px) 40vw, 90vw"
                className="object-contain object-shadow-dark"
              />
            </div>
          );
        })}
      </Reveal>

      <Reveal className="mt-12 md:mt-14">
        <Link href="/corporate" className="btn btn-primary">
          Explore corporate
        </Link>
      </Reveal>
    </section>
  );
}
