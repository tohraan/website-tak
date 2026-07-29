import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { MaskReveal } from "@/lib/motion/MaskReveal";
import { StoryProcess } from "./StoryProcess";
import { FinalCTA } from "@/components/home/FinalCTA";

export function OurStoryClient() {
  return (
    <main>
      {/* Cinematic hero */}
      <section className="relative min-h-[90svh] w-full overflow-hidden bg-on-background">
        <Image
          src="/images/etihad/etihad-a380-4.jpeg"
          alt="Etihad A380 die-cast model in a wooden shadow-box frame"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/40" />
        <div className="relative z-10 min-h-[90svh] flex flex-col justify-end px-margin-mobile md:px-margin-desktop pb-12 md:pb-24">
          <MaskReveal>
            <h1 className="font-headline font-black uppercase text-white leading-[0.95] text-[9.5vw] md:text-[7vw] lg:text-display-2xl max-w-4xl">
              Not a model plane. A signal.
            </h1>
          </MaskReveal>
        </div>
      </section>

      {/* Positioning */}
      <section className="bg-background px-margin-mobile md:px-margin-desktop py-20 md:py-[var(--spacing-section)]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          <Reveal className="lg:col-span-5">
            <span className="font-headline text-eyebrow uppercase tracking-[0.2em] text-primary mb-4 block">
              Why TAK Exists
            </span>
            <h2 className="font-headline font-black text-display-md uppercase text-on-surface leading-[1.05]">
              Identity-display, not toy collectible.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7 flex flex-col justify-center gap-8">
            <p className="font-body text-xl text-on-surface-variant leading-relaxed">
              This isn&apos;t the diecast-collectible category, and it isn&apos;t
              priced or marketed like one. It&apos;s premium personal and
              corporate memorabilia — aviation-themed, built for
              identity-display. The plane and the frame are the delivery
              mechanism; what people are actually buying is a way to put
              something they care about on the wall.
            </p>
            <p className="font-body text-xl text-on-surface-variant leading-relaxed">
              Every frame starts with a real 20cm die-cast model — sourced,
              checked, and mounted by hand. The plaque behind it is designed
              one order at a time, not pulled from a template.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <div className="h-1 w-16 bg-primary-container" />
              <span className="font-data-mono uppercase tracking-widest text-primary text-sm">
                Hand-Built · Dubai
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      <StoryProcess />

      {/* Brand statement — real, unattributed. No fabricated founder or quote. */}
      <section className="bg-background px-margin-mobile md:px-margin-desktop py-24 md:py-[var(--spacing-section)] text-center">
        <Reveal className="max-w-4xl mx-auto">
          <span className="material-symbols-outlined text-primary-container text-5xl mb-8 inline-block">
            format_quote
          </span>
          <blockquote className="font-headline font-black text-display-lg uppercase leading-[1.05] text-on-surface">
            We don&apos;t sell model planes. We sell the{" "}
            <span className="underline decoration-primary-container decoration-4">moment</span>{" "}
            you point at the wall and say — that&apos;s what I flew.
          </blockquote>
        </Reveal>
      </section>

      <FinalCTA />
    </main>
  );
}
