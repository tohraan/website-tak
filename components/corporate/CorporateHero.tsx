import { MaskReveal } from "@/lib/motion/MaskReveal";
import { Reveal } from "@/components/Reveal";

export function CorporateHero() {
  return (
    <section className="relative min-h-[85svh] w-full bg-on-background grain-overlay flex flex-col justify-end px-margin-mobile md:px-margin-desktop pt-32 pb-16 md:pb-24">
      <Reveal>
        <span className="font-headline text-eyebrow uppercase tracking-[0.3em] text-primary-container mb-6 block">
          Corporate &amp; Institutional
        </span>
      </Reveal>
      <MaskReveal>
        <h1 className="font-headline font-black uppercase text-white leading-[0.92] text-[12vw] md:text-[7vw] lg:text-display-2xl max-w-5xl">
          Recognition, engineered for scale.
        </h1>
      </MaskReveal>
      <Reveal delay={0.3} className="mt-8">
        <p className="font-body text-xl text-white/60 max-w-2xl">
          Corporate gifting, airline recognition programs, retirement
          commissions, retail partnerships — the same hand-built standard as
          every individual piece, sized to your organization.
        </p>
      </Reveal>
    </section>
  );
}
