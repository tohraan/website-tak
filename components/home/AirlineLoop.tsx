"use client";

import dynamic from "next/dynamic";
import type { ReactNode } from "react";
import { SiEmirates, SiEtihadairways, SiSaudia, SiLufthansa, SiBritishairways, SiAirindia } from "react-icons/si";
import { PRODUCTS } from "@/data/products";
import { Icon } from "@/components/Icon";

const LogoLoop = dynamic(() => import("@/components/LogoLoop"), { ssr: false });

// Simple Icons doesn't carry marks for every carrier we fly — anything
// missing falls back to a generic plane glyph rather than a fabricated logo.
// Concorde is the exception: it's an aircraft, not an airline, but every
// piece we sell is in British Airways' heritage livery, so it gets BA's mark.
const BRAND_ICONS: Record<string, ReactNode> = {
  Emirates: <SiEmirates />,
  Etihad: <SiEtihadairways />,
  Saudia: <SiSaudia />,
  Lufthansa: <SiLufthansa />,
  "British Airways": <SiBritishairways />,
  "Air India": <SiAirindia />,
  Concorde: <SiBritishairways />,
};

const AIRLINES = Array.from(new Map(PRODUCTS.map((p) => [p.airline, p.accent])).entries());

function AirlineMark({ name, accent }: { name: string; accent: string }) {
  return (
    <span
      className="airline-mark"
      style={{ "--mark-color": accent } as React.CSSProperties}
      role="img"
      aria-label={name}
      title={name}
    >
      <span className="airline-mark__icon">{BRAND_ICONS[name] ?? <Icon name="plane" size={42} />}</span>
    </span>
  );
}

const DOT = { node: <span className="airline-mark__dot" aria-hidden="true">&middot;</span> };

const logos = AIRLINES.flatMap(([name, accent]) => [DOT, { node: <AirlineMark name={name} accent={accent} /> }]);

export function AirlineLoop() {
  return (
    <div className="bg-white py-6">
      <LogoLoop
        logos={logos}
        speed={45}
        direction="left"
        logoHeight={44}
        gap={40}
        pauseOnHover
        fadeOut
        fadeOutColor="#ffffff"
        ariaLabel="Airlines we frame"
      />
    </div>
  );
}
