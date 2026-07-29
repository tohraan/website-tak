import { Reveal } from "@/components/Reveal";
import { WA_MESSAGES, waLink } from "@/data/site";

export function CorporateCTA() {
  return (
    <section className="bg-black px-margin-mobile md:px-margin-desktop py-20 md:py-28 text-center">
      <Reveal className="max-w-2xl mx-auto">
        <h2 className="font-headline font-semibold text-display-lg text-white mb-5">
          Let&apos;s scope it.
        </h2>
        <p className="font-body text-gray-300 text-lg max-w-md mx-auto mb-8">
          Message us directly with the volume and occasion — we&apos;ll
          respond with real specifics, not a form confirmation.
        </p>
        <a
          href={waLink(WA_MESSAGES.corporate)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-primary text-on-primary font-headline text-sm font-semibold tracking-wide px-10 py-4 hover:bg-primary-deep transition-colors"
        >
          Start a Corporate Enquiry
        </a>
      </Reveal>
    </section>
  );
}
