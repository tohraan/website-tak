import { Reveal } from "@/components/Reveal";
import { WA_MESSAGES, waLink } from "@/data/site";
import { CorporateLeadForm } from "@/components/corporate/CorporateLeadForm";

export function CorporateCTA() {
  return (
    <section className="bg-black px-margin-mobile md:px-margin-desktop py-20 md:py-28">
      <div className="max-w-2xl mx-auto">
        <Reveal className="text-center mb-12">
          <h2 className="font-headline font-semibold text-display-lg text-white mb-5">
            Let&apos;s scope it.
          </h2>
          <p className="font-body text-gray-300 text-lg max-w-md mx-auto mb-8">
            Tell us the volume and occasion — on WhatsApp for a quick
            back-and-forth, or leave the details below and we&apos;ll
            follow up personally.
          </p>
          <a
            href={waLink(WA_MESSAGES.corporate)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-primary text-on-primary font-headline text-sm font-semibold tracking-wide px-10 py-4 hover:bg-primary-deep transition-colors"
          >
            Start a Corporate Enquiry on WhatsApp
          </a>
        </Reveal>

        <Reveal delay={0.1} className="bg-white p-6 md:p-10">
          <h3 className="font-headline text-lg text-black mb-6">
            Or send us the specifics directly
          </h3>
          <CorporateLeadForm />
        </Reveal>
      </div>
    </section>
  );
}
