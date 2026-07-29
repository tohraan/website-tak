import Link from "next/link";
import { Reveal } from "@/components/Reveal";

export function CorporateSection() {
  return (
    <section className="bg-black px-margin-mobile md:px-margin-desktop py-16 md:py-[var(--spacing-section)]">
      <Reveal className="max-w-[1280px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <span className="font-headline text-eyebrow uppercase tracking-widest text-primary block mb-3">
            Corporate
          </span>
          <h2 className="font-headline font-semibold text-display-md text-white max-w-lg">
            Corporate gifting and airline recognition programs, at volume.
          </h2>
        </div>
        <Link
          href="/corporate"
          className="shrink-0 bg-primary text-on-primary px-8 py-4 font-headline text-sm font-semibold tracking-wide hover:bg-primary-deep transition-colors whitespace-nowrap"
        >
          Explore Corporate
        </Link>
      </Reveal>
    </section>
  );
}
