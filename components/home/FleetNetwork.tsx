import {
  FLEET_COUNT,
  FLEET_ROW_BOTTOM,
  FLEET_ROW_TOP,
  type AirlineBrand,
} from "@/data/airlines";

/**
 * Global Fleet Network — the operators we build for.
 *
 * Two runways of marks drifting past each other in opposite directions at
 * different speeds, emerging from and dissolving back into the ground at each
 * edge, over a hairline route line with nodes on it.
 *
 * Deliberately a server component with zero JavaScript. The previous version
 * of this section pulled in a dynamically-imported, `ssr: false` marquee
 * library to do the same job. Everything here — the infinite loop, the two
 * directions, the hover pause, the reduced-motion fallback — is CSS, so the
 * section costs nothing on the client and cannot hydrate late or mismatch.
 *
 * The seam: each row renders its brands TWICE and animates to
 * `translateX(-50%)`. At the end of the cycle the second copy sits exactly
 * where the first one started, so the loop is mathematically continuous
 * rather than approximately continuous — no jump, no reset, no gap, at any
 * viewport width. The duplicate is `aria-hidden`, so screen readers hear the
 * list once.
 */

function Mark({ brand }: { brand: AirlineBrand }) {
  const Icon = brand.mark;
  return (
    <span
      className="fleet-mark"
      title={brand.name}
      style={
        brand.scale
          ? ({ "--fleet-scale": brand.scale } as React.CSSProperties)
          : undefined
      }
    >
      {Icon ? (
        <Icon className="fleet-mark__icon" />
      ) : (
        // Carriers Simple Icons has no official mark for. A set wordmark is
        // honest; a hand-traced approximation of someone's trademark is not.
        <span className="fleet-mark__wordmark font-headline">{brand.wordmark}</span>
      )}
    </span>
  );
}

function Runway({
  brands,
  direction,
  seconds,
  label,
}: {
  brands: AirlineBrand[];
  direction: "left" | "right";
  seconds: number;
  label: string;
}) {
  return (
    <div className="fleet-runway" role="group" aria-label={label}>
      <div
        className={`fleet-track fleet-track--${direction}`}
        style={{ animationDuration: `${seconds}s` }}
      >
        <ul className="fleet-set">
          {brands.map((brand) => (
            <li key={brand.name}>
              <span className="sr-only">{brand.name}</span>
              <span aria-hidden="true">
                <Mark brand={brand} />
              </span>
            </li>
          ))}
        </ul>
        {/* The seam copy. Hidden from assistive tech and from the
            reduced-motion layout, where there is nothing to loop. */}
        <ul className="fleet-set fleet-set--seam" aria-hidden="true">
          {brands.map((brand) => (
            <li key={`${brand.name}-seam`}>
              <Mark brand={brand} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function FleetNetwork() {
  return (
    <section
      id="fleet-network"
      className="section-rhythm bg-gray-100 overflow-hidden"
    >
      <div className="max-w-body mx-auto px-margin-mobile md:px-margin-desktop text-center">
        <p className="eyebrow font-headline">Global aviation network</p>
        <h2 className="font-headline font-semibold text-display-lg text-black mt-4 max-w-[18ch] mx-auto">
          The fleets we build for.
        </h2>
        <p className="font-body text-base md:text-lg text-gray-600 mt-6 max-w-reading mx-auto">
          {FLEET_COUNT} carriers and cargo operators across the Gulf, Europe,
          South Asia and the Pacific — every livery matched by hand, in the
          same workshop.
        </p>
      </div>

      <div className="fleet-network mt-12 md:mt-16">
        <Runway
          brands={FLEET_ROW_TOP}
          direction="left"
          seconds={128}
          label="Airlines we build for, first group"
        />
        <Runway
          brands={FLEET_ROW_BOTTOM}
          direction="right"
          seconds={167}
          label="Airlines we build for, second group"
        />
      </div>

      <p className="font-body text-sm text-gray-500 text-center mt-10 md:mt-12 px-margin-mobile">
        Connecting the brands that move the world.
      </p>
    </section>
  );
}
