import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";

const STEPS = [
  {
    phase: "Enquiry",
    body: "Tell us the scope — how many pieces, which aircraft or airlines, and the occasion. We reply directly, not through a ticketing queue.",
  },
  {
    phase: "Scope & Quote",
    body: "We confirm customization (branding, engraving, packaging) and volume pricing in writing before anything is produced.",
  },
  {
    phase: "Production",
    body: "Every piece is still hand-assembled — the same standard as a single order, run in parallel for the batch.",
  },
  {
    phase: "Delivery",
    body: "Shipped or available for collection in Dubai, coordinated around your timeline.",
  },
];

export function CorporateProcess() {
  return (
    <section className="bg-surface-container-low px-margin-mobile md:px-margin-desktop py-20 md:py-[var(--spacing-section)]">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        <Reveal className="lg:col-span-4">
          <h2 className="font-headline font-black text-display-md uppercase text-on-surface leading-none">
            How a corporate order moves.
          </h2>
        </Reveal>

        <RevealGroup className="lg:col-span-7 lg:col-start-6 space-y-12" staggerMs={100}>
          {STEPS.map((step, i) => (
            <RevealItem key={step.phase} className="flex gap-6 md:gap-10">
              <span className="font-data-mono text-outline text-sm shrink-0 pt-1">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-headline text-xl uppercase text-on-surface mb-2">
                  {step.phase}
                </h3>
                <p className="font-body text-on-surface-variant text-lg max-w-lg">{step.body}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
