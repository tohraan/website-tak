import { MaskReveal } from "@/lib/motion/MaskReveal";
import { Reveal } from "@/components/Reveal";
import { WA_MESSAGES, waLink } from "@/data/site";

export function FinalCTA() {
  return (
    <section className="bg-on-background py-32 md:py-48 px-margin-mobile md:px-margin-desktop text-center">
      <MaskReveal className="max-w-4xl mx-auto">
        <h2 className="font-headline font-black text-display-2xl uppercase text-white leading-[0.95]">
          Ready to <span className="text-primary-container">see yours?</span>
        </h2>
      </MaskReveal>
      <Reveal delay={0.3} className="mt-10">
        <a
          href={waLink(WA_MESSAGES.generic)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block yellow-gradient-soft text-on-primary-fixed font-headline text-lg uppercase tracking-widest px-12 py-5 transition-transform hover:scale-[1.02] active:scale-[0.98]"
        >
          Order on WhatsApp
        </a>
        <p className="font-body text-white/50 text-sm mt-6">
          No forms, no signup — just message us and we&apos;ll walk you
          through it.
        </p>
      </Reveal>
    </section>
  );
}
