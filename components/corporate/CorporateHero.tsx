import Image from "next/image";
import { getProduct } from "@/data/products";
import { Reveal } from "@/components/Reveal";

const PIECE = getProduct("british-airways-a380-navy")!;

export function CorporateHero() {
  return (
    <section
      data-scheme="dark"
      className="scene ground-ink min-h-[88svh] flex items-center"
    >
      <div className="w-full grid md:grid-cols-2 items-center gap-10 md:gap-0">
        <div className="order-2 md:order-1 px-margin-mobile md:pl-margin-desktop md:pr-10 pb-16 md:pb-0">
          <Reveal>
            <p className="eyebrow font-headline text-primary">
              Corporate &amp; Institutional
            </p>
            <h1 className="font-headline font-semibold text-display-xl text-white mt-5 max-w-[15ch]">
              Recognition, engineered for scale.
            </h1>
            <p className="font-body text-lg text-gray-400 mt-6 max-w-[46ch]">
              Corporate gifting, airline recognition programs, retirement
              commissions, retail partnerships — the same hand-built standard as
              every individual piece, sized to your organization.
            </p>
          </Reveal>
        </div>

        <div className="order-1 md:order-2 relative h-[42svh] md:h-[78svh] w-full md:w-[110%] md:-mr-[10%] pt-28 md:pt-0">
          <Image
            src={PIECE.images[0]}
            alt={PIECE.name}
            fill
            priority
            sizes="(min-width: 768px) 58vw, 100vw"
            className="object-contain md:object-left object-shadow-dark"
          />
        </div>
      </div>
    </section>
  );
}
