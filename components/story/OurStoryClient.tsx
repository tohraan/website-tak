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
    body: "A 50 AED deposit starts production. We prepare the specific die-cast model and design your plaque if you've asked for customization.",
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
    <main>
      {/* Opening statement — one sentence, its own screen. */}
      <section className="scene ground-mist min-h-[80svh] flex flex-col items-center justify-center text-center px-margin-mobile md:px-margin-desktop pt-32 pb-20">
        <Reveal>
          <p className="eyebrow font-headline">Our story</p>
          <h1 className="font-headline font-semibold text-display-2xl text-black mt-5 max-w-[14ch] mx-auto">
            Not a model plane. A signal.
          </h1>
          <p className="font-body text-lg text-gray-600 mt-7 max-w-[52ch] mx-auto">
            Every real buyer — a pilot, someone with a personal connection to an
            airline, a corporate gifting client — is buying a way to say
            &ldquo;this is what I flew.&rdquo;
          </p>
        </Reveal>
      </section>

      {/* Why TAK exists — object left, running off the edge. */}
      <section className="scene bg-white min-h-[86svh] flex items-center py-20">
        <div className="w-full grid md:grid-cols-2 items-center gap-12 md:gap-0">
          <Reveal className="relative h-[46svh] md:h-[70svh] w-full md:w-[108%] md:-ml-[8%]">
            <Image
              src="/images/etihad/etihad-a380-3.png"
              alt="Etihad A380 die-cast model in a wooden shadow-box frame"
              fill
              sizes="(min-width: 768px) 55vw, 92vw"
              className="object-contain md:object-right object-shadow-lg"
            />
          </Reveal>
          <Reveal delay={0.1} className="px-margin-mobile md:pr-margin-desktop md:pl-12">
            <p className="eyebrow font-headline">Why TAK exists</p>
            <p className="font-headline font-medium text-display-md text-black mt-5 max-w-[20ch]">
              Not a collectible. Memorabilia.
            </p>
            <p className="font-body text-lg text-gray-600 mt-6 max-w-[46ch]">
              This isn&apos;t the diecast-collectible category, and it isn&apos;t
              priced or marketed like one. Every frame starts with a real 20cm
              die-cast model — checked and mounted by hand. The plaque behind it
              is designed one order at a time, not pulled from a template.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Edge-to-edge photography — the workshop, not a diagram of it. */}
      <section className="grid grid-cols-2 md:grid-cols-4">
        {["lifestyle-3", "lifestyle-7", "lifestyle-11", "lifestyle-15"].map((name) => (
          <div key={name} className="relative aspect-[3/4]">
            <Image
              src={`/images/lifestyle/${name}.jpeg`}
              alt=""
              fill
              sizes="(min-width: 768px) 25vw, 50vw"
              className="object-cover"
            />
          </div>
        ))}
      </section>

      <section
        id="process"
        className="bg-white scroll-mt-20 px-margin-mobile md:px-margin-desktop section-rhythm"
      >
        <div className="max-w-[1080px] mx-auto">
          <Reveal className="text-center mb-16 md:mb-24">
            <p className="eyebrow font-headline">The process</p>
            <h2 className="font-headline font-semibold text-display-xl text-black mt-4">
              How it&apos;s made.
            </h2>
          </Reveal>
          <RevealGroup
            className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-16"
            staggerMs={80}
          >
            {STEPS.map((step) => (
              <RevealItem key={step.phase}>
                <span className="font-data-mono text-sm text-primary-deep">
                  {step.phase}
                </span>
                <h3 className="font-headline font-semibold text-display-md text-black mt-3 mb-3">
                  {step.title}
                </h3>
                <p className="font-body text-lg text-gray-600 max-w-[44ch]">
                  {step.body}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* The line the whole business rests on, given a room of its own. */}
      <section
        data-scheme="dark"
        className="scene ground-ink min-h-[70svh] flex items-center justify-center px-margin-mobile md:px-margin-desktop py-24"
      >
        <Reveal>
          <blockquote className="font-headline font-medium text-display-xl text-white text-center max-w-[20ch] mx-auto">
            &ldquo;That&apos;s what I flew.&rdquo;
          </blockquote>
          <p className="font-body text-lg text-gray-400 text-center mt-8 max-w-[46ch] mx-auto">
            We don&apos;t sell model planes. We sell the moment you point at the
            wall and say it.
          </p>
        </Reveal>
      </section>

      <section className="bg-white px-margin-mobile md:px-margin-desktop section-rhythm text-center">
        <Reveal>
          <h2 className="font-headline font-semibold text-display-lg text-black max-w-[16ch] mx-auto">
            Ready to see yours?
          </h2>
          <p className="font-body text-lg text-gray-600 mt-5 max-w-[44ch] mx-auto">
            Message us on WhatsApp — no forms, no account, just a real
            conversation.
          </p>
          <a
            href={waLink(WA_MESSAGES.generic)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary mt-9"
          >
            Order on WhatsApp
          </a>
        </Reveal>
      </section>
    </main>
  );
}
