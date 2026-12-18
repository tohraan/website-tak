// Real catalog — sourced from docs/product_document.md Section 5.
// "Current Catalog (Aircraft/Airlines Available)": Emirates A380, Etihad A380,
// Air Arabia A320, flydubai 737 MAX, Saudia 787, Concorde (British Airways heritage livery).
//
// Each airline ships multiple distinct plaque designs (different background
// art/color, occasionally a different frame color) rather than one design per
// airline — every visually distinct design is its own SKU with its own page.
// Designs that are just duplicate/near-duplicate photos of the same plaque
// stay grouped as one product with a multi-image gallery.

import { FRAME_SIZE, SITE } from "./site";

export type AirframeClass = "wide-body" | "narrow-body" | "heritage";

export interface Product {
  slug: string;
  airline: string;
  aircraft: string;
  name: string; // display name, e.g. "Emirates A380 — Crimson"
  design: string; // just the design label, e.g. "Crimson"
  airframeClass: AirframeClass;
  accent: string; // hex, this design's dominant background color
  images: string[]; // public/ paths, primary first
  blurb: string;
}

export const PRODUCTS: Product[] = [
  // Emirates A380 — 5 designs
  {
    slug: "emirates-a380-crimson",
    airline: "Emirates",
    aircraft: "Airbus A380",
    name: "Emirates A380 — Crimson",
    design: "Crimson",
    airframeClass: "wide-body",
    accent: "#7A1B1F",
    images: ["/images/emirates/emirates-a380-1.png"],
    blurb:
      "A 20cm die-cast Emirates A380 on a deep crimson diagonal-stripe plaque, hand-mounted in a black wooden shadow-box frame.",
  },
  {
    slug: "emirates-a380-scarlet",
    airline: "Emirates",
    aircraft: "Airbus A380",
    name: "Emirates A380 — Scarlet",
    design: "Scarlet",
    airframeClass: "wide-body",
    accent: "#D71921",
    images: ["/images/emirates/emirates-a380-2.png"],
    blurb:
      "A 20cm die-cast Emirates A380 on a bold scarlet plaque, hand-mounted in a black wooden shadow-box frame.",
  },
  {
    slug: "emirates-a380-emerald",
    airline: "Emirates",
    aircraft: "Airbus A380",
    name: "Emirates A380 — Emerald",
    design: "Emerald",
    airframeClass: "wide-body",
    accent: "#1B5E3A",
    images: ["/images/emirates/emirates-a380-3.png"],
    blurb:
      "A 20cm die-cast Emirates A380 on a deep emerald plaque, hand-mounted in a black wooden shadow-box frame.",
  },
  {
    slug: "emirates-a380-white",
    airline: "Emirates",
    aircraft: "Airbus A380",
    name: "Emirates A380 — White",
    design: "White",
    airframeClass: "wide-body",
    accent: "#EDEBE6",
    images: ["/images/emirates/emirates-a380-4.png"],
    blurb:
      "A 20cm die-cast Emirates A380 on a clean white plaque, hand-mounted in a black wooden shadow-box frame.",
  },
  {
    slug: "emirates-a380-crimson-white-frame",
    airline: "Emirates",
    aircraft: "Airbus A380",
    name: "Emirates A380 — Crimson, White Frame",
    design: "Crimson, White Frame",
    airframeClass: "wide-body",
    accent: "#7A1B1F",
    images: ["/images/emirates/emirates-a380-5.png"],
    blurb:
      "A 20cm die-cast Emirates A380 on a crimson diagonal-stripe plaque, hand-mounted in a white wooden shadow-box frame.",
  },

  // Etihad A380 — 1 design
  {
    slug: "etihad-a380",
    airline: "Etihad",
    aircraft: "Airbus A380",
    name: "Etihad A380",
    design: "Standard",
    airframeClass: "wide-body",
    accent: "#BD8B13",
    images: [
      "/images/etihad/etihad-a380-1.png",
      "/images/etihad/etihad-a380-2.png",
      "/images/etihad/etihad-a380-3.png",
    ],
    blurb:
      "A 20cm die-cast Etihad A380, hand-mounted in a wooden shadow-box frame with a custom-printed plaque.",
  },

  // Air Arabia A320 — 3 designs
  {
    slug: "air-arabia-a320-heritage-red",
    airline: "Air Arabia",
    aircraft: "Airbus A320",
    name: "Air Arabia A320 — Heritage Red",
    design: "Heritage Red",
    airframeClass: "narrow-body",
    accent: "#C81E2C",
    images: ["/images/air-arabia/air-arabia-a320-1.png"],
    blurb:
      "A 20cm die-cast Air Arabia A320 on a red plaque with a heritage skyline motif, hand-mounted in a black wooden shadow-box frame.",
  },
  {
    slug: "air-arabia-a320-cream",
    airline: "Air Arabia",
    aircraft: "Airbus A320",
    name: "Air Arabia A320 — Cream",
    design: "Cream",
    airframeClass: "narrow-body",
    accent: "#E8DCC4",
    images: ["/images/air-arabia/air-arabia-a320-2.png"],
    blurb:
      "A 20cm die-cast Air Arabia A320 on a cream plaque, hand-mounted in a black wooden shadow-box frame.",
  },
  {
    slug: "air-arabia-a320-white",
    airline: "Air Arabia",
    aircraft: "Airbus A320",
    name: "Air Arabia A320 — White",
    design: "White",
    airframeClass: "narrow-body",
    accent: "#F2F2F2",
    images: [
      "/images/air-arabia/air-arabia-a320-3.png",
      "/images/air-arabia/air-arabia-a320-4.png",
    ],
    blurb:
      "A 20cm die-cast Air Arabia A320 on a white plaque, hand-mounted in a black wooden shadow-box frame.",
  },

  // flydubai 737 MAX — 3 designs
  {
    slug: "flydubai-737-max-navy",
    airline: "flydubai",
    aircraft: "Boeing 737 MAX",
    name: "flydubai 737 MAX — Navy",
    design: "Navy",
    airframeClass: "narrow-body",
    accent: "#14315C",
    images: ["/images/flydubai/flydubai-737max-1.png"],
    blurb:
      "A 20cm die-cast flydubai 737 MAX on a navy plaque, hand-mounted in a black wooden shadow-box frame.",
  },
  {
    slug: "flydubai-737-max-white-red",
    airline: "flydubai",
    aircraft: "Boeing 737 MAX",
    name: "flydubai 737 MAX — White, Red Text",
    design: "White, Red Text",
    airframeClass: "narrow-body",
    accent: "#E4432F",
    images: ["/images/flydubai/flydubai-737max-2.png"],
    blurb:
      "A 20cm die-cast flydubai 737 MAX on a white plaque with red lettering, hand-mounted in a black wooden shadow-box frame.",
  },
  {
    slug: "flydubai-737-max-white-blue",
    airline: "flydubai",
    aircraft: "Boeing 737 MAX",
    name: "flydubai 737 MAX — White, Blue Text",
    design: "White, Blue Text",
    airframeClass: "narrow-body",
    accent: "#1A3E8C",
    images: ["/images/flydubai/flydubai-737max-4.png"],
    blurb:
      "A 20cm die-cast flydubai 737 MAX on a white plaque with blue lettering, hand-mounted in a black wooden shadow-box frame.",
  },

  // Saudia 787 — 1 design
  {
    slug: "saudia-787",
    airline: "Saudia",
    aircraft: "Boeing 787",
    name: "Saudia 787",
    design: "Standard",
    airframeClass: "wide-body",
    accent: "#0E6E3C",
    images: [
      "/images/saudia/saudia-787-1.png",
      "/images/saudia/saudia-787-3.png",
      "/images/saudia/saudia-787-4.png",
    ],
    blurb:
      "A 20cm die-cast Saudia 787, hand-mounted in a wooden shadow-box frame with a custom-printed plaque.",
  },

  // Concorde — 4 designs
  {
    slug: "concorde-red",
    airline: "Concorde",
    aircraft: "Aerospatiale/BAC Concorde",
    name: "Concorde — Red",
    design: "Red",
    airframeClass: "heritage",
    accent: "#A31E22",
    images: ["/images/concorde/concorde-1.png"],
    blurb:
      "A 20cm die-cast Concorde, British Airways heritage livery, on a red plaque, hand-mounted in a black wooden shadow-box frame.",
  },
  {
    slug: "concorde-white-red",
    airline: "Concorde",
    aircraft: "Aerospatiale/BAC Concorde",
    name: "Concorde — White, Red Text",
    design: "White, Red Text",
    airframeClass: "heritage",
    accent: "#C41E3A",
    images: ["/images/concorde/concorde-2.png", "/images/concorde/concorde-4.png"],
    blurb:
      "A 20cm die-cast Concorde, British Airways heritage livery, on a white plaque with red lettering, hand-mounted in a black wooden shadow-box frame.",
  },
  {
    slug: "concorde-white-navy",
    airline: "Concorde",
    aircraft: "Aerospatiale/BAC Concorde",
    name: "Concorde — White, Navy Text",
    design: "White, Navy Text",
    airframeClass: "heritage",
    accent: "#14284A",
    images: ["/images/concorde/concorde-3.png"],
    blurb:
      "A 20cm die-cast Concorde, British Airways heritage livery, on a white plaque with navy lettering, hand-mounted in a black wooden shadow-box frame.",
  },
  {
    slug: "concorde-navy",
    airline: "Concorde",
    aircraft: "Aerospatiale/BAC Concorde",
    name: "Concorde — Navy",
    design: "Navy",
    airframeClass: "heritage",
    accent: "#14284A",
    images: ["/images/concorde/concorde-5.png"],
    blurb:
      "A 20cm die-cast Concorde, British Airways heritage livery, on a navy plaque, hand-mounted in a black wooden shadow-box frame.",
  },

  // Air India A350 — 4 designs
  {
    slug: "air-india-a350-white",
    airline: "Air India",
    aircraft: "Airbus A350",
    name: "Air India A350 — White",
    design: "White",
    airframeClass: "wide-body",
    accent: "#4B2E83",
    images: ["/images/air-india/air-india-a350-1.png"],
    blurb:
      "A 20cm die-cast Air India A350 on a white plaque, hand-mounted in a black wooden shadow-box frame.",
  },
  {
    slug: "air-india-a350-purple",
    airline: "Air India",
    aircraft: "Airbus A350",
    name: "Air India A350 — Purple",
    design: "Purple",
    airframeClass: "wide-body",
    accent: "#4B2E83",
    images: ["/images/air-india/air-india-a350-2.png"],
    blurb:
      "A 20cm die-cast Air India A350 on a deep purple plaque, hand-mounted in a black wooden shadow-box frame.",
  },
  {
    slug: "air-india-a350-red-special-edition",
    airline: "Air India",
    aircraft: "Airbus A350",
    name: "Air India A350 — Red Special Edition",
    design: "Red Special Edition",
    airframeClass: "wide-body",
    accent: "#A31E2A",
    images: ["/images/air-india/air-india-a350-3.png"],
    blurb:
      "A 20cm die-cast Air India A350 on a red \"Special Edition\" plaque, hand-mounted in a black wooden shadow-box frame.",
  },
  {
    slug: "air-india-a350-gold",
    airline: "Air India",
    aircraft: "Airbus A350",
    name: "Air India A350 — Gold",
    design: "Gold",
    airframeClass: "wide-body",
    accent: "#C9A24B",
    images: ["/images/air-india/air-india-a350-4.png"],
    blurb:
      "A 20cm die-cast Air India A350 on a gold plaque, hand-mounted in a black wooden shadow-box frame.",
  },

  // British Airways A380 — 4 designs
  {
    slug: "british-airways-a380-red",
    airline: "British Airways",
    aircraft: "Airbus A380",
    name: "British Airways A380 — Red",
    design: "Red",
    airframeClass: "wide-body",
    accent: "#C41E3A",
    images: ["/images/british-airways/british-airways-a380-1.png"],
    blurb:
      "A 20cm die-cast British Airways A380 on a red diagonal-stripe plaque, hand-mounted in a black wooden shadow-box frame.",
  },
  {
    slug: "british-airways-a380-white",
    airline: "British Airways",
    aircraft: "Airbus A380",
    name: "British Airways A380 — White",
    design: "White",
    airframeClass: "wide-body",
    accent: "#0D2A5C",
    images: ["/images/british-airways/british-airways-a380-2.png"],
    blurb:
      "A 20cm die-cast British Airways A380 on a white diagonal-stripe plaque, hand-mounted in a black wooden shadow-box frame.",
  },
  {
    slug: "british-airways-a380-navy",
    airline: "British Airways",
    aircraft: "Airbus A380",
    name: "British Airways A380 — Navy",
    design: "Navy",
    airframeClass: "wide-body",
    accent: "#0D2A5C",
    images: ["/images/british-airways/british-airways-a380-3.png"],
    blurb:
      "A 20cm die-cast British Airways A380 on a navy diagonal-stripe plaque, hand-mounted in a black wooden shadow-box frame.",
  },
  {
    slug: "british-airways-a380-navy-special-edition",
    airline: "British Airways",
    aircraft: "Airbus A380",
    name: "British Airways A380 — Navy Special Edition",
    design: "Navy Special Edition",
    airframeClass: "wide-body",
    accent: "#0D2A5C",
    images: ["/images/british-airways/british-airways-a380-4.png"],
    blurb:
      "A 20cm die-cast British Airways A380 on a navy \"Special Edition\" plaque, hand-mounted in a black wooden shadow-box frame.",
  },

  // Lufthansa A380 — 4 designs
  {
    slug: "lufthansa-a380-gold",
    airline: "Lufthansa",
    aircraft: "Airbus A380",
    name: "Lufthansa A380 — Gold",
    design: "Gold",
    airframeClass: "wide-body",
    accent: "#E8A33D",
    images: ["/images/lufthansa/lufthansa-a380-1.png"],
    blurb:
      "A 20cm die-cast Lufthansa A380 on a gold plaque, hand-mounted in a black wooden shadow-box frame.",
  },
  {
    slug: "lufthansa-a380-navy",
    airline: "Lufthansa",
    aircraft: "Airbus A380",
    name: "Lufthansa A380 — Navy",
    design: "Navy",
    airframeClass: "wide-body",
    accent: "#14284A",
    images: ["/images/lufthansa/lufthansa-a380-2.png"],
    blurb:
      "A 20cm die-cast Lufthansa A380 on a navy plaque, hand-mounted in a black wooden shadow-box frame.",
  },
  {
    slug: "lufthansa-a380-white",
    airline: "Lufthansa",
    aircraft: "Airbus A380",
    name: "Lufthansa A380 — White",
    design: "White",
    airframeClass: "wide-body",
    accent: "#14284A",
    images: ["/images/lufthansa/lufthansa-a380-3.png"],
    blurb:
      "A 20cm die-cast Lufthansa A380 on a white plaque, hand-mounted in a black wooden shadow-box frame.",
  },
  {
    slug: "lufthansa-a380-charcoal",
    airline: "Lufthansa",
    aircraft: "Airbus A380",
    name: "Lufthansa A380 — Charcoal",
    design: "Charcoal",
    airframeClass: "wide-body",
    accent: "#2B2B2E",
    images: ["/images/lufthansa/lufthansa-a380-4.png"],
    blurb:
      "A 20cm die-cast Lufthansa A380 on a charcoal plaque, hand-mounted in a black wooden shadow-box frame.",
  },
];

// Derived, not hand-counted — page copy and metadata read these so the numbers
// cannot drift out of sync with the catalogue.
export const AIRLINE_COUNT = new Set(PRODUCTS.map((p) => p.airline)).size;

export function getProduct(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug);
}

// Search-friendly name: "Emirates A380 — Crimson" → "Emirates A380 Model Frame — Crimson".
export function productTitle(product: Product) {
  const [model, design] = product.name.split(" — ");
  return design ? `${model} Model Frame — ${design}` : `${model} Model Frame`;
}

// Says what the photo shows, for image search and screen readers.
export function productAlt(product: Product) {
  const [model, design] = product.name.split(" — ");
  const frame = product.slug.endsWith("white-frame") ? "white" : "black";
  const plaque = design ? `, ${design.replace(/, White Frame$/, "")} design` : "";
  return `${model} die-cast model in a ${frame} shadow-box frame${plaque}`;
}

// Same airline first, then the rest of the catalogue starting after this
// piece, so every product gets linked from somewhere other than /catalog.
export function relatedProducts(product: Product, count = 4) {
  // By slug: a product handed to a client component is a copy, not this object.
  const i = PRODUCTS.findIndex((p) => p.slug === product.slug);
  const rest = [...PRODUCTS.slice(i + 1), ...PRODUCTS.slice(0, i)];
  return [
    ...rest.filter((p) => p.airline === product.airline),
    ...rest.filter((p) => p.airline !== product.airline),
  ].slice(0, count);
}

// Physical spec — identical for every piece. docs/product_document.md Section 2.
export const PHYSICAL_SPEC = [
  { label: "Frame", value: `Wooden shadow-box frame, ${FRAME_SIZE}` },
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
