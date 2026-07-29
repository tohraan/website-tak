import Image from "next/image";
import { MaskReveal } from "@/lib/motion/MaskReveal";
import { Reveal } from "@/components/Reveal";

export function BrandStory() {
  return (
    <section className="bg-background py-24 md:py-[var(--spacing-section)] px-margin-mobile md:px-margin-desktop">
      <div className="max-w-[1280px] mx-auto">
        <MaskReveal>
          <p className="font-headline font-bold uppercase text-on-surface leading-[1.05] text-display-lg max-w-4xl">
            Not a model plane.{" "}
            <span className="text-on-surface-variant">A signal.</span>
          </p>
        </MaskReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mt-16 md:mt-24 items-end">
          <Reveal className="lg:col-span-5">
            <p className="font-body text-xl md:text-2xl text-on-surface-variant leading-relaxed">
              Every real buyer — a pilot, someone with a personal connection
              to an airline, a corporate gifting client — is buying a way to
              say <em className="text-on-surface not-italic">&ldquo;this is what I flew.&rdquo;</em>{" "}
              The plane and the frame are just the delivery mechanism.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-3 lg:col-start-7">
            <div className="font-headline font-black text-display-2xl leading-none text-on-surface">
              20cm
            </div>
            <div className="font-headline text-eyebrow uppercase tracking-[0.2em] text-on-surface-variant mt-2">
              Scale of every model
            </div>
          </Reveal>

          <Reveal delay={0.15} className="lg:col-span-3">
            <div className="font-headline font-black text-display-2xl leading-none text-on-surface">
              100%
            </div>
            <div className="font-headline text-eyebrow uppercase tracking-[0.2em] text-on-surface-variant mt-2">
              Hand-assembled, not mass-produced
            </div>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-24 md:mt-32">
          <Reveal className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="/images/concorde/concorde-2.jpeg"
              alt="Concorde die-cast model in a wooden shadow-box frame"
              fill
              className="object-cover"
            />
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col justify-center py-8 lg:py-0 lg:pl-8">
            <span className="font-headline text-eyebrow uppercase tracking-[0.2em] text-primary mb-4 block">
              Built By Hand
            </span>
            <p className="font-body text-2xl md:text-3xl text-on-surface leading-snug">
              Every frame starts with a real 20cm die-cast model — sourced,
              checked, and mounted by hand. The plaque behind it is
              designed one order at a time, not pulled from a template.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
