import { PROOF_ITEMS } from "@/data/proof";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";
import { WA_MESSAGES, waLink } from "@/data/site";

export function HomeProof() {
  return (
    <section className="py-24 bg-surface">
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop">
        <Reveal className="flex justify-between items-end mb-12">
          <div>
            <span className="text-primary font-headline uppercase tracking-widest block mb-2 text-sm">
              Real Deliveries
            </span>
            <h2 className="font-headline text-4xl uppercase">
              Already On Shelves And Cockpits Across The Gulf
            </h2>
            <p className="text-secondary font-body text-lg mt-2">
              Real deliveries, real pilots, real collectors.
            </p>
          </div>
        </Reveal>

        {PROOF_ITEMS.length > 0 ? (
          <RevealGroup className="grid md:grid-cols-3 gap-8">
            {PROOF_ITEMS.map((item) => (
              <RevealItem key={item.name} className="bg-on-surface p-8 border-t-4 border-primary">
                <p className="text-white font-body text-lg italic mb-6">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="text-white font-bold uppercase text-sm">{item.name}</div>
                <div className="text-primary font-data-mono text-xs">{item.role}</div>
              </RevealItem>
            ))}
          </RevealGroup>
        ) : (
          <Reveal className="bg-on-surface p-10 md:p-12 border-t-4 border-primary flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <p className="text-surface-variant font-body text-lg max-w-xl">
              We&apos;re just getting the first real delivery photos in from
              buyers across the Gulf — this section fills in as they land, not
              with stock photography.
            </p>
            <a
              href={waLink(WA_MESSAGES.generic)}
              target="_blank"
              rel="noopener noreferrer"
              className="yellow-gradient text-on-primary-fixed px-6 py-3 font-headline text-sm uppercase font-bold whitespace-nowrap"
            >
              Be Next On The Wall
            </a>
          </Reveal>
        )}
      </div>
    </section>
  );
}
