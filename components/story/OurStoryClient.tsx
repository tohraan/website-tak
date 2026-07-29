import Image from "next/image";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";
import { WA_MESSAGES, waLink } from "@/data/site";

const STEPS = [
  {
    phase: "01",
    title: "You reach out",
    body: "Most conversations start on Instagram and move to WhatsApp. We reply fast and walk you through the standard piece or a customized one.",
  },
  {
    phase: "02",
    title: "A deposit secures it",
    body: "A 50 AED deposit starts production. We source the specific die-cast model and design your plaque in Canva if you've asked for customization.",
  },
  {
    phase: "03",
    title: "Hand assembly",
    body: "Every frame is assembled by hand — the model mounted, the plaque set behind it, built and checked before it's ever photographed for you.",
  },
  {
    phase: "04",
    title: "You approve, then it ships",
    body: "We send photos of the finished piece before anything ships. Pay the balance, then it's couriered at cost or ready for self-collection in Dubai.",
  },
];

export function OurStoryClient() {
  return (
    <main className="pt-24">
      <section className="px-margin-mobile md:px-margin-desktop max-w-[1280px] mx-auto mb-16 md:mb-24">
        <Reveal>
          <h1 className="font-headline font-semibold text-display-xl text-black max-w-2xl">
            Not a model plane. A signal.
          </h1>
          <p className="font-body text-gray-600 text-lg mt-5 max-w-lg">
            Every real buyer — a pilot, someone with a personal connection to
            an airline, a corporate gifting client — is buying a way to say
            &ldquo;this is what I flew.&rdquo;
          </p>
        </Reveal>
      </section>

      <section className="px-margin-mobile md:px-margin-desktop max-w-[1280px] mx-auto mb-16 md:mb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <Reveal className="relative aspect-[4/3] bg-gray-50">
            <Image
              src="/images/etihad/etihad-a380-4.png"
              alt="Etihad A380 die-cast model in a wooden shadow-box frame"
              fill
              className="object-contain p-8"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <span className="font-headline text-eyebrow uppercase tracking-widest text-gray-600 block mb-3">
              Why TAK exists
            </span>
            <p className="font-body text-xl text-black leading-relaxed mb-4">
              This isn&apos;t the diecast-collectible category, and it isn&apos;t
              priced or marketed like one. It&apos;s premium personal and
              corporate memorabilia — built for identity-display.
            </p>
            <p className="font-body text-gray-600 leading-relaxed">
              Every frame starts with a real 20cm die-cast model — sourced,
              checked, and mounted by hand. The plaque behind it is designed
              one order at a time, not pulled from a template.
            </p>
          </Reveal>
        </div>
      </section>

      <section id="process" className="bg-gray-50 py-16 md:py-24 scroll-mt-20">
        <div className="px-margin-mobile md:px-margin-desktop max-w-[1280px] mx-auto">
          <Reveal>
            <h2 className="font-headline font-semibold text-display-md text-black mb-12">
              How it&apos;s made
            </h2>
          </Reveal>
          <RevealGroup className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10" staggerMs={80}>
            {STEPS.map((step) => (
              <RevealItem key={step.phase} className="flex gap-6">
                <span className="font-data-mono text-gray-400 text-sm shrink-0 pt-1">
                  {step.phase}
                </span>
                <div>
                  <h3 className="font-headline text-lg text-black mb-2">{step.title}</h3>
                  <p className="font-body text-gray-600">{step.body}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="px-margin-mobile md:px-margin-desktop max-w-[1280px] mx-auto py-16 md:py-24">
        <Reveal className="max-w-3xl">
          <blockquote className="font-headline font-medium text-display-md text-black leading-snug">
            &ldquo;We don&apos;t sell model planes. We sell the moment you
            point at the wall and say — that&apos;s what I flew.&rdquo;
          </blockquote>
        </Reveal>
      </section>

      <section className="px-margin-mobile md:px-margin-desktop max-w-[1280px] mx-auto mb-16 md:mb-24">
        <Reveal className="bg-black text-white p-10 md:p-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <h2 className="font-headline font-semibold text-2xl mb-3">Ready to see yours?</h2>
            <p className="font-body text-gray-300">
              Message us on WhatsApp — no forms, no account, just a real
              conversation.
            </p>
          </div>
          <a
            href={waLink(WA_MESSAGES.generic)}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary text-on-primary font-headline text-sm font-semibold tracking-wide px-8 py-4 hover:bg-primary-deep transition-colors whitespace-nowrap"
          >
            Order on WhatsApp
          </a>
        </Reveal>
      </section>
    </main>
  );
}
