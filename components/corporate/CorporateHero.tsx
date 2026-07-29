import { Reveal } from "@/components/Reveal";

export function CorporateHero() {
  return (
    <section className="relative min-h-[60svh] w-full bg-black flex flex-col justify-end px-margin-mobile md:px-margin-desktop pt-32 pb-16 md:pb-20">
      <Reveal>
        <span className="font-headline text-eyebrow uppercase tracking-widest text-primary mb-4 block">
          Corporate &amp; Institutional
        </span>
        <h1 className="font-headline font-semibold text-display-xl text-white max-w-2xl leading-tight">
          Recognition, engineered for scale.
        </h1>
        <p className="font-body text-lg text-gray-300 max-w-xl mt-5">
          Corporate gifting, airline recognition programs, retirement
          commissions, retail partnerships — the same hand-built standard as
          every individual piece, sized to your organization.
        </p>
      </Reveal>
    </section>
  );
}
