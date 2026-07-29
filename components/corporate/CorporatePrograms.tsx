import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";

// Real program categories TAK is positioned for — context_document.md
// Section 1 (B2B2C track). Deliberately no named clients or case studies:
// the two real leads on file (an airline retirement-gift program, a
// corporate gifting distributor) are warm but unconverted, not delivered
// engagements — presenting them as proof would misrepresent where this
// track actually stands.
const PROGRAMS = [
  {
    number: "01",
    title: "Corporate Gifting",
    body: "Branded or personalized pieces for client gifts, onboarding kits, or milestone recognition — ordered at volume, priced accordingly.",
  },
  {
    number: "02",
    title: "Airline & Crew Recognition",
    body: "Retirement commissions, service-anniversary pieces, and crew recognition gifts built around the specific aircraft that mattered.",
  },
  {
    number: "03",
    title: "Events & Team Orders",
    body: "Matching pieces for a squadron, a department, or an event — same build standard, coordinated as a set.",
  },
  {
    number: "04",
    title: "Retail Partnerships",
    body: "Wholesale conversations for retailers who want this in front of an aviation-interested customer base.",
  },
];

export function CorporatePrograms() {
  return (
    <section className="bg-background px-margin-mobile md:px-margin-desktop py-20 md:py-[var(--spacing-section)]">
      <div className="max-w-[1280px] mx-auto">
        <Reveal className="mb-16 max-w-2xl">
          <h2 className="font-headline font-black text-display-lg uppercase text-on-surface leading-[1.02]">
            What we build for organizations.
          </h2>
        </Reveal>

        <RevealGroup className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
          {PROGRAMS.map((program) => (
            <RevealItem key={program.number} className="border-t border-outline-variant pt-8">
              <span className="font-data-mono text-primary text-sm block mb-4">
                {program.number}
              </span>
              <h3 className="font-headline text-2xl uppercase text-on-surface mb-3">
                {program.title}
              </h3>
              <p className="font-body text-on-surface-variant text-lg max-w-md">
                {program.body}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
