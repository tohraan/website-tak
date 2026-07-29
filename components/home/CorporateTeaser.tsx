import Link from "next/link";
import { Reveal } from "@/components/Reveal";

export function CorporateTeaser() {
  return (
    <section className="bg-on-background grain-overlay py-24 md:py-[var(--spacing-section)] px-margin-mobile md:px-margin-desktop">
      <Reveal className="max-w-[1280px] mx-auto flex flex-col lg:flex-row items-start lg:items-end justify-between gap-10">
        <div>
          <span className="font-headline text-eyebrow uppercase tracking-[0.2em] text-primary-container mb-4 block">
            B2B &amp; Corporate
          </span>
          <h2 className="font-headline font-black text-display-lg uppercase text-white leading-[1.02] max-w-2xl">
            Recognition, at the scale your organization needs.
          </h2>
          <p className="font-body text-white/60 text-lg mt-6 max-w-xl">
            Retirement commissions, corporate gifting, airline recognition
            programs — the same hand-built standard, engineered for volume.
          </p>
        </div>
        <Link
          href="/corporate"
          className="shrink-0 border border-white/30 text-white px-8 py-4 font-headline text-sm uppercase tracking-widest transition-colors hover:bg-white hover:text-black whitespace-nowrap"
        >
          Explore Corporate →
        </Link>
      </Reveal>
    </section>
  );
}
