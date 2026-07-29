"use client";

import Image from "next/image";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";
import { WA_MESSAGES, waLink } from "@/data/site";

// Source screen "our_story_aero_dynamic_heritage" invents a 1988 founding,
// a team of flight-test engineers, a Wichita HQ, a named "Captain Elias
// Vance" founder quote, and a 12-point stress-test program. None of that is
// TAK. Every section below keeps the source's layout and motion, with real
// content from docs/context_document.md and docs/product_document.md.
const PROCESS_STEPS = [
  {
    phase: "PHASE 01",
    title: "You Reach Out",
    body: "Most conversations start on Instagram and move to WhatsApp. We reply fast — usually inside 15 minutes — and walk you through whether you want the standard piece or a customized one.",
  },
  {
    phase: "PHASE 02",
    title: "A Deposit Secures It",
    body: "A 50 AED deposit starts production. From there we source the specific die-cast model from a local Dubai supplier and design your plaque in Canva if you've asked for customization.",
  },
  {
    phase: "PHASE 03",
    title: "Hand Assembly",
    body: "Every frame is assembled by hand — the model mounted, the plaque set behind it, the whole thing built and checked before it's ever photographed for you.",
  },
  {
    phase: "PHASE 04",
    title: "You Approve, Then It Ships",
    body: "We send photos of the finished piece before anything ships. Pay the remaining balance, and it's couriered at cost or ready for self-collection in Dubai.",
  },
];

export function OurStoryClient() {
  return (
    <main className="pt-24">
      {/* Hero */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-[1280px] mx-auto mb-24 md:mb-32">
        <div className="relative h-[420px] md:h-[620px] w-full overflow-hidden mb-12">
          <Image
            src="/images/etihad/etihad-a380-4.jpeg"
            alt="Etihad A380 die-cast model in a wooden shadow-box frame"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          <Reveal className="absolute bottom-8 md:bottom-12 left-6 md:left-12 z-20 max-w-2xl">
            <h1 className="font-headline text-4xl md:text-6xl uppercase mb-4">
              Not A Model Plane. <span className="yellow-gradient-text">A Signal.</span>
            </h1>
            <p className="font-body text-lg text-secondary max-w-lg">
              Every real buyer — a pilot, someone with a personal connection
              to an airline, a corporate gifting client — is buying a way to
              say &ldquo;this is what I flew, this is what I care about.&rdquo;
            </p>
          </Reveal>
        </div>
      </section>

      {/* Bento: why TAK exists */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-[1280px] mx-auto mb-24 md:mb-32">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          <Reveal className="md:col-span-7 bg-surface-container p-8 md:p-12 border border-outline-variant/30 flex flex-col justify-between">
            <div>
              <h2 className="font-headline text-3xl uppercase mb-6">
                Why TAK <br />
                Exists
              </h2>
              <p className="font-body text-on-surface mb-8">
                This isn&apos;t the diecast-collectible category, and it
                isn&apos;t priced or marketed like one. It&apos;s premium
                personal and corporate memorabilia — aviation-themed, built
                for identity-display. The plane and the frame are the
                delivery mechanism; what people are actually buying is a way
                to put something they care about on the wall.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="h-1 w-24 bg-primary-container" />
              <span className="font-data-mono uppercase tracking-widest text-primary text-sm">
                Hand-Built · Dubai
              </span>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-5 relative h-full min-h-[320px] md:min-h-[400px] overflow-hidden">
            <Image
              src="/images/concorde/concorde-2.jpeg"
              alt="Concorde die-cast model in a wooden shadow-box frame"
              fill
              className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
          </Reveal>
          <Reveal delay={0.15} className="md:col-span-4 bg-primary-container p-8 md:p-12 flex flex-col justify-center items-center text-center">
            <div className="font-headline text-5xl md:text-6xl mb-2 text-on-primary-container">
              20cm
            </div>
            <div className="font-headline text-xs uppercase tracking-widest text-on-primary-container">
              Scale Of Every Model
            </div>
          </Reveal>
          <Reveal delay={0.2} className="md:col-span-8 bg-inverse-surface text-white p-8 md:p-12 border border-white/10">
            <h3 className="font-headline text-2xl uppercase mb-4 text-primary-fixed">
              Built By Hand, Not By Machine
            </h3>
            <p className="font-body text-secondary-fixed-dim">
              Every frame starts with a real 20cm die-cast model — sourced,
              checked, and mounted by hand. The plaque behind it is designed
              one order at a time, not pulled from a template. From the
              first sketch to the final seal, nothing about this is
              mass-produced.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Vertical process steps */}
      <section id="process" className="bg-surface-container-low py-20 md:py-32 scroll-mt-20">
        <div className="px-margin-mobile md:px-margin-desktop max-w-[1280px] mx-auto">
          <div className="flex flex-col md:flex-row gap-gutter">
            <div className="md:w-1/3 mb-12 md:mb-0">
              <h2 className="font-headline text-3xl uppercase md:sticky md:top-32">
                How It&apos;s <br />
                <span className="text-primary">Made</span>
              </h2>
            </div>
            <RevealGroup className="md:w-2/3 space-y-16 md:space-y-24" staggerMs={120}>
              {PROCESS_STEPS.map((step) => (
                <RevealItem key={step.phase} className="relative pl-12 step-marker">
                  <span className="font-data-mono text-primary mb-2 block text-sm">
                    {step.phase}
                  </span>
                  <h4 className="font-headline text-2xl uppercase mb-4">{step.title}</h4>
                  <p className="font-body text-secondary max-w-xl">{step.body}</p>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </section>

      {/* Brand statement — real, unattributed. The source fabricated a
          named founder quote ("Captain Elias Vance"); no such person or
          quote is confirmed, so this stays unattributed rather than
          inventing one. */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-[1280px] mx-auto py-20 md:py-32 text-center">
        <Reveal className="max-w-4xl mx-auto">
          <span className="material-symbols-outlined text-primary-container text-6xl mb-8">
            format_quote
          </span>
          <blockquote className="font-headline text-3xl md:text-5xl uppercase leading-tight">
            &ldquo;We don&apos;t sell model planes. We sell the{" "}
            <span className="underline decoration-primary-container decoration-4">
              moment
            </span>{" "}
            you point at the wall and say — that&apos;s what I flew.&rdquo;
          </blockquote>
        </Reveal>
      </section>

      {/* Final CTA */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-[1280px] mx-auto mb-24 md:mb-32">
        <Reveal className="bg-black text-white p-10 md:p-16 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="relative z-10">
            <h2 className="font-headline text-3xl uppercase mb-4">
              Ready To See Yours?
            </h2>
            <p className="font-body text-surface-variant max-w-md">
              Message us on WhatsApp — no forms, no account, just a real
              conversation about your frame.
            </p>
          </div>
          <a
            href={waLink(WA_MESSAGES.generic)}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 bg-primary-container text-on-primary-container px-10 py-4 font-headline uppercase tracking-widest hover:bg-white transition-all active:scale-95 whitespace-nowrap"
          >
            Order on WhatsApp
          </a>
        </Reveal>
      </section>
    </main>
  );
}
