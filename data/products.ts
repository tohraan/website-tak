// Real catalog — sourced from docs/product_document.md Section 5.
// "Current Catalog (Aircraft/Airlines Available)": Emirates A380, Etihad A380,
// Air Arabia A320, flydubai 737 MAX, Saudia 787, Concorde (British Airways heritage livery).

import { SITE } from "./site";

export type AirframeClass = "wide-body" | "narrow-body" | "heritage";

export interface Product {
  slug: string;
  airline: string;
  aircraft: string;
  name: string; // display name, e.g. "Emirates A380"
  airframeClass: AirframeClass;
  accent: string; // hex, airline brand color used for card/border treatment
  images: string[]; // public/ paths, primary first
  blurb: string;
}

export const PRODUCTS: Product[] = [
  {
    slug: "emirates-a380",
    airline: "Emirates",
    aircraft: "Airbus A380",
    name: "Emirates A380",
    airframeClass: "wide-body",
    accent: "#D71921",
    images: [
      "/images/emirates/emirates-a380-1.png",
      "/images/emirates/emirates-a380-2.png",
      "/images/emirates/emirates-a380-3.png",
      "/images/emirates/emirates-a380-4.png",
      "/images/emirates/emirates-a380-5.png",
    ],
    blurb:
      "A 20cm die-cast Emirates A380, hand-mounted in a wooden shadow-box frame with a custom-printed plaque.",
  },
  {
    slug: "etihad-a380",
    airline: "Etihad",
    aircraft: "Airbus A380",
    name: "Etihad A380",
    airframeClass: "wide-body",
    accent: "#BD8B13",
    images: [
      "/images/etihad/etihad-a380-1.png",
      "/images/etihad/etihad-a380-2.png",
      "/images/etihad/etihad-a380-3.png",
      "/images/etihad/etihad-a380-4.png",
    ],
    blurb:
      "A 20cm die-cast Etihad A380, hand-mounted in a wooden shadow-box frame with a custom-printed plaque.",
  },
  {
    slug: "air-arabia-a320",
    airline: "Air Arabia",
    aircraft: "Airbus A320",
    name: "Air Arabia A320",
    airframeClass: "narrow-body",
    accent: "#E30613",
    images: [
      "/images/air-arabia/air-arabia-a320-1.png",
      "/images/air-arabia/air-arabia-a320-2.png",
      "/images/air-arabia/air-arabia-a320-3.png",
      "/images/air-arabia/air-arabia-a320-4.png",
    ],
    blurb:
      "A 20cm die-cast Air Arabia A320, hand-mounted in a wooden shadow-box frame with a custom-printed plaque.",
  },
  {
    slug: "flydubai-737-max",
    airline: "flydubai",
    aircraft: "Boeing 737 MAX",
    name: "flydubai 737 MAX",
    airframeClass: "narrow-body",
    accent: "#0072BC",
    images: [
      "/images/flydubai/flydubai-737max-1.png",
      "/images/flydubai/flydubai-737max-2.png",
      "/images/flydubai/flydubai-737max-3.png",
      "/images/flydubai/flydubai-737max-4.png",
    ],
    blurb:
      "A 20cm die-cast flydubai 737 MAX, hand-mounted in a wooden shadow-box frame with a custom-printed plaque.",
  },
  {
    slug: "saudia-787",
    airline: "Saudia",
    aircraft: "Boeing 787",
    name: "Saudia 787",
    airframeClass: "wide-body",
    accent: "#00693C",
    images: [
      "/images/saudia/saudia-787-1.png",
      "/images/saudia/saudia-787-2.png",
      "/images/saudia/saudia-787-3.png",
      "/images/saudia/saudia-787-4.png",
    ],
    blurb:
      "A 20cm die-cast Saudia 787, hand-mounted in a wooden shadow-box frame with a custom-printed plaque.",
  },
  {
    slug: "concorde",
    airline: "Concorde",
    aircraft: "Aerospatiale/BAC Concorde",
    name: "Concorde",
    airframeClass: "heritage",
    accent: "#1A2744",
    images: [
      "/images/concorde/concorde-1.png",
      "/images/concorde/concorde-2.png",
      "/images/concorde/concorde-3.png",
      "/images/concorde/concorde-4.png",
      "/images/concorde/concorde-5.png",
    ],
    blurb:
      "A 20cm die-cast Concorde, British Airways heritage livery, hand-mounted in a wooden shadow-box frame with a custom-printed plaque.",
  },
  {
    slug: "air-india-a350",
    airline: "Air India",
    aircraft: "Airbus A350",
    name: "Air India A350",
    airframeClass: "wide-body",
    accent: "#B7282E",
    images: [
      "/images/air-india/air-india-a350-1.png",
      "/images/air-india/air-india-a350-2.png",
      "/images/air-india/air-india-a350-3.png",
      "/images/air-india/air-india-a350-4.png",
    ],
    blurb:
      "A 20cm die-cast Air India A350, hand-mounted in a wooden shadow-box frame with a custom-printed plaque.",
  },
  {
    slug: "british-airways-a380",
    airline: "British Airways",
    aircraft: "Airbus A380",
    name: "British Airways A380",
    airframeClass: "wide-body",
    accent: "#075AAA",
    images: [
      "/images/british-airways/british-airways-a380-1.png",
      "/images/british-airways/british-airways-a380-2.png",
      "/images/british-airways/british-airways-a380-3.png",
      "/images/british-airways/british-airways-a380-4.png",
    ],
    blurb:
      "A 20cm die-cast British Airways A380, hand-mounted in a wooden shadow-box frame with a custom-printed plaque.",
  },
  {
    slug: "lufthansa-a380",
    airline: "Lufthansa",
    aircraft: "Airbus A380",
    name: "Lufthansa A380",
    airframeClass: "wide-body",
    accent: "#0A2240",
    images: [
      "/images/lufthansa/lufthansa-a380-1.png",
      "/images/lufthansa/lufthansa-a380-2.png",
      "/images/lufthansa/lufthansa-a380-3.png",
      "/images/lufthansa/lufthansa-a380-4.png",
    ],
    blurb:
      "A 20cm die-cast Lufthansa A380, hand-mounted in a wooden shadow-box frame with a custom-printed plaque.",
  },
];

export function getProduct(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug);
}

// Physical spec — identical for every piece. docs/product_document.md Section 2.
export const PHYSICAL_SPEC = [
  { label: "Frame", value: "IKEA Sannahed shadow-box frame" },
  { label: "Model", value: "20cm scale die-cast aircraft replica" },
  { label: "Plaque", value: "Custom-designed backdrop, printed per order" },
  { label: "Assembly", value: "Fully hand-assembled by the founder" },
] as const;

// Two variants only. docs/product_document.md Section 4.
export const VARIANTS = [
  {
    id: "standard" as const,
    label: "Standard",
    priceAED: SITE.standardPriceAED,
    description: "Fixed plaque design, no personalization.",
  },
  {
    id: "customized" as const,
    label: "Customized",
    priceAED: SITE.standardPriceAED + SITE.customizationAddOnAED,
    description:
      "We redesign the plaque per your request — background, text, and layout. Talk it through with us on WhatsApp.",
  },
];

export type VariantId = (typeof VARIANTS)[number]["id"];
