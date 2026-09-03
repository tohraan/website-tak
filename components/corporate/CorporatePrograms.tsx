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
    <section className="bg-white px-margin-mobile md:px-margin-desktop py-24 md:py-32">
      <div className="max-w-[1280px] mx-auto">
        <Reveal className="text-center mb-16 md:mb-24">
          <p className="eyebrow font-headline">Programs</p>
          <h2 className="font-headline font-semibold text-display-xl text-black mt-4 max-w-[18ch] mx-auto">
            What we build for organizations.
          </h2>
        </Reveal>

        <RevealGroup className="max-w-[1080px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-14">
          {PROGRAMS.map((program) => (
            <RevealItem key={program.number} className="border-t border-gray-200 pt-6">
              <span className="font-data-mono text-primary text-sm block mb-3">
                {program.number}
              </span>
              <h3 className="font-headline font-semibold text-display-md text-black mb-3">{program.title}</h3>
              <p className="font-body text-lg text-gray-600 max-w-[44ch]">{program.body}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
