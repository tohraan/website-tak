import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";

// Source screen: "The Engineering Protocol" — CNC milling, laser-etched
// brass plates, "zero-failure" testing. None of that is real for a
// hand-assembled shadow-box frame. Repurposed with the same 3-card layout
// into the real, confirmed physical build (product_document.md Section 2).
const CARDS = [
  {
    icon: "inventory_2",
    title: "The Frame",
    body: "An IKEA Sannahed shadow-box frame — purchased retail, not mass-sourced from a factory line.",
  },
  {
    icon: "flight",
    title: "The Model",
    body: "A 20cm scale die-cast aircraft replica, sourced individually from a local Dubai shop for every order.",
  },
  {
    icon: "design_services",
    title: "The Plaque",
    body: "A custom-printed backdrop, designed one order at a time in Canva — never pulled from a fixed template.",
  },
];

export function HomeBuildSpec() {
  return (
    <section className="py-24 bg-surface-container-low">
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop">
        <Reveal className="text-center mb-16">
          <span className="text-primary font-headline uppercase tracking-widest block mb-2 text-sm">
            Built By Hand, Not By Machine
          </span>
          <h2 className="font-headline text-4xl uppercase">The Build</h2>
        </Reveal>
        <RevealGroup className="grid md:grid-cols-3 gap-8">
          {CARDS.map((card) => (
            <RevealItem
              key={card.title}
              className="bg-white p-8 aviation-border group hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="text-primary-container mb-6">
                <span className="material-symbols-outlined text-4xl">
                  {card.icon}
                </span>
              </div>
              <h4 className="font-headline text-xl uppercase mb-4">
                {card.title}
              </h4>
              <p className="text-secondary text-base">{card.body}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
