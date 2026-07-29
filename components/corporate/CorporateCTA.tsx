import { MaskReveal } from "@/lib/motion/MaskReveal";
import { Reveal } from "@/components/Reveal";
import { WA_MESSAGES, waLink } from "@/data/site";

export function CorporateCTA() {
  return (
    <section className="bg-on-background px-margin-mobile md:px-margin-desktop py-32 md:py-48 text-center">
      <MaskReveal className="max-w-3xl mx-auto">
        <h2 className="font-headline font-black text-display-xl uppercase text-white leading-[0.95]">
          Let&apos;s scope it.
        </h2>
      </MaskReveal>
      <Reveal delay={0.3} className="mt-10">
        <p className="font-body text-white/60 text-lg max-w-md mx-auto mb-8">
          Message us directly with the volume and occasion — we&apos;ll
          respond with real specifics, not a form confirmation.
        </p>
        <a
          href={waLink(WA_MESSAGES.corporate)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-primary-container text-on-primary-container font-headline text-sm uppercase tracking-widest px-10 py-5 font-bold hover:brightness-110 transition-all active:scale-95"
        >
          Start a Corporate Enquiry
        </a>
      </Reveal>
    </section>
  );
}
