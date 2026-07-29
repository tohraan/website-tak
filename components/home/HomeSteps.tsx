import { RevealGroup, RevealItem } from "@/components/Reveal";

// Source screen: "Restored to Mach 1 Standards" — Procurement/Engineering/
// Calibration, a fictional 120-point restoration protocol. Repurposed with
// the same 3-step layout into the real fulfillment process
// (product_document.md Section 7).
const STEPS = [
  {
    icon: "chat",
    title: "01. You Reach Out",
    body: "Message us on Instagram or WhatsApp. We walk you through the standard piece or the customization options.",
  },
  {
    icon: "build",
    title: "02. We Build It",
    body: "A 50 AED deposit secures your order. We source the specific die-cast model and hand-assemble your frame.",
  },
  {
    icon: "local_shipping",
    title: "03. You Approve & Receive",
    body: "We send photos of the finished piece before anything ships. Pay the balance, then collect in Dubai or have it couriered.",
  },
];

export function HomeSteps() {
  return (
    <section className="py-24 bg-on-surface text-white relative overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop relative z-10">
        <div className="text-center mb-20">
          <h2 className="font-headline text-4xl uppercase mb-4">
            How Every <span className="text-primary-container">Order Moves</span>
          </h2>
          <p className="max-w-2xl mx-auto text-surface-variant font-body text-lg">
            No account, no self-serve checkout — just a real conversation and
            a frame built one order at a time.
          </p>
        </div>
        <RevealGroup className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {STEPS.map((step) => (
            <RevealItem key={step.title} className="flex flex-col items-center text-center">
              <div className="w-20 h-20 yellow-gradient flex items-center justify-center mb-6 clip-slant">
                <span className="material-symbols-outlined text-black text-4xl">
                  {step.icon}
                </span>
              </div>
              <h3 className="font-headline text-xl uppercase mb-3">{step.title}</h3>
              <p className="text-surface-variant">{step.body}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
