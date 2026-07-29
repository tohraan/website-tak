import { Reveal } from "@/components/Reveal";
import { WA_MESSAGES, waLink } from "@/data/site";

// Source screen: an email newsletter capture ("Join the Flight Deck") with
// no real backend behind it. Repurposed into the one channel that's
// actually real and working for TAK — WhatsApp — using the same dark,
// diagonal-accent panel treatment.
export function HomeFinalCTA() {
  return (
    <section className="py-24 px-margin-mobile md:px-margin-desktop bg-white">
      <Reveal className="max-w-[1280px] mx-auto bg-on-surface p-10 md:p-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-full yellow-gradient opacity-10 translate-x-20 rotate-12" />
        <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-headline text-4xl text-white uppercase mb-4">
              Ready To See Yours On The Wall?
            </h2>
            <p className="text-surface-variant font-body text-lg">
              No forms, no signup — just message us and we&apos;ll walk you
              through it in minutes.
            </p>
          </div>
          <div className="flex md:justify-end">
            <a
              href={waLink(WA_MESSAGES.generic)}
              target="_blank"
              rel="noopener noreferrer"
              className="yellow-gradient text-on-primary-fixed px-10 py-5 font-headline text-lg uppercase tracking-widest yellow-glow-hover transition-all active:scale-95"
            >
              Order on WhatsApp
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
