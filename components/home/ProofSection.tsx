import { PROOF_ITEMS } from "@/data/proof";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";
import { WA_MESSAGES, waLink } from "@/data/site";

export function ProofSection() {
  return (
    <section className="bg-background py-24 md:py-[var(--spacing-section)] px-margin-mobile md:px-margin-desktop">
      <div className="max-w-[1280px] mx-auto">
        <Reveal className="mb-16">
          <span className="font-headline text-eyebrow uppercase tracking-[0.2em] text-primary mb-4 block">
            Real Deliveries
          </span>
          <h2 className="font-headline font-black text-display-lg uppercase text-on-surface leading-[1.02] max-w-3xl">
            Already on shelves and cockpits across the Gulf.
          </h2>
        </Reveal>

        {PROOF_ITEMS.length > 0 ? (
          <RevealGroup className="grid md:grid-cols-3 gap-8">
            {PROOF_ITEMS.map((item) => (
              <RevealItem key={item.name} className="border-t border-outline-variant pt-8">
                <p className="font-body text-xl text-on-surface italic mb-6">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="font-headline uppercase text-sm">{item.name}</div>
                <div className="font-data-mono text-xs text-on-surface-variant">{item.role}</div>
              </RevealItem>
            ))}
          </RevealGroup>
        ) : (
          <Reveal className="border-t border-outline-variant pt-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <p className="font-body text-xl text-on-surface-variant max-w-xl">
              Real delivery photos are just starting to come in from buyers
              across the Gulf — this fills in as they land, not with stock
              photography.
            </p>
            <a
              href={waLink(WA_MESSAGES.generic)}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline font-headline text-sm uppercase tracking-widest text-on-surface whitespace-nowrap"
            >
              Be Next On The Wall →
            </a>
          </Reveal>
        )}
      </div>
    </section>
  );
}
