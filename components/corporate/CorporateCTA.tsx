import { Reveal } from "@/components/Reveal";
import { WA_MESSAGES, waLink } from "@/data/site";
import { CorporateLeadForm } from "@/components/corporate/CorporateLeadForm";

export function CorporateCTA() {
  return (
    <section className="bg-white px-margin-mobile md:px-margin-desktop section-rhythm">
      <div className="max-w-[680px] mx-auto">
        <Reveal className="text-center">
          <p className="eyebrow font-headline">Get in touch</p>
          <h2 className="font-headline font-semibold text-display-xl text-black mt-4">
            Let&apos;s scope it.
          </h2>
          <p className="font-body text-lg text-gray-600 mt-6 max-w-[46ch] mx-auto">
            Tell us the volume and occasion — on WhatsApp for a quick
            back-and-forth, or leave the details below and we&apos;ll follow up
            personally.
          </p>
          <a
            href={waLink(WA_MESSAGES.corporate)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary mt-9"
          >
            Start an enquiry on WhatsApp
          </a>
        </Reveal>

        <Reveal delay={0.1} className="mt-20 pt-16 border-t border-gray-200">
          <p className="eyebrow font-headline text-center mb-8">
            Or send us the specifics
          </p>
          <CorporateLeadForm />
        </Reveal>
      </div>
    </section>
  );
}
