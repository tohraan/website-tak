import { PRODUCTS, type Product } from "./products";

// Airlines with three or more designs get a page of their own. Etihad and
// Saudia have one design each, so their product page already answers that
// search and a collection page would only duplicate it.
export interface Collection {
  slug: string;
  airline: string; // must match Product.airline
  title: string; // <title>, without the brand suffix
  heading: string;
  description: string;
  intro: string;
  about: string;
  giftNote: string;
  updated: string; // change only when the words or designs on the page change
}

export const COLLECTIONS: Collection[] = [
  {
    slug: "emirates",
    airline: "Emirates",
    title: "Emirates A380 Model Frames",
    heading: "Emirates A380 frames.",
    description:
      "Framed Emirates A380 die-cast models in crimson, scarlet, emerald and white. Hand-assembled to order in Dubai. Compare all five designs.",
    intro:
      "Five designs around the same aircraft: a 20cm die-cast Emirates A380. Four come in a black frame, and one crimson design comes in white.",
    about:
      "Emirates took its first A380 in 2008 and went on to run the largest A380 fleet in the world. It is also the livery with the most designs in our own collection.",
    giftNote:
      "For someone who flew or worked on the A380, crimson is closest to a classic Emirates look. White is the easiest to place in a home that already has colour on the walls.",
    updated: "2026-12-18",
  },
  {
    slug: "air-arabia",
    airline: "Air Arabia",
    title: "Air Arabia A320 Model Frames",
    heading: "Air Arabia A320 frames.",
    description:
      "Framed Air Arabia A320 die-cast models in red, cream and white. Hand-assembled to order in Dubai, for crew, pilots and enthusiasts in the UAE.",
    intro:
      "Three designs around a 20cm die-cast Air Arabia A320, including a red plaque with a heritage skyline motif.",
    about:
      "Air Arabia began flying from Sharjah in 2003 and built its network on the Airbus A320. If someone you know trained, upgraded or spent their career on that fleet, this is the aircraft they will recognise first.",
    giftNote:
      "Heritage Red is the most decorative of the three. Cream and white keep the attention on the aircraft and leave a calm background for a name or a date.",
    updated: "2026-12-18",
  },
  {
    slug: "flydubai",
    airline: "flydubai",
    title: "flydubai 737 MAX Model Frames",
    heading: "flydubai 737 MAX frames.",
    description:
      "Framed flydubai Boeing 737 MAX die-cast models with navy or white plaques. Hand-assembled to order in Dubai. See all three designs.",
    intro:
      "Three designs around a 20cm die-cast flydubai Boeing 737 MAX: one on navy, and two on white with red or blue lettering.",
    about:
      "flydubai started flying from Dubai in 2009 and grew up on the Boeing 737. The 737 MAX is the newest version of that aircraft in its fleet, and the one we frame.",
    giftNote:
      "Navy gives the strongest contrast against the white fuselage. The two white designs differ only in lettering, so choose the colour that suits the room.",
    updated: "2026-12-18",
  },
  {
    slug: "concorde",
    airline: "Concorde",
    title: "Concorde Gifts: Framed Concorde Models",
    heading: "Concorde, framed.",
    description:
      "Concorde gifts for enthusiasts: framed die-cast models in British Airways heritage livery, on red, white or navy. Hand-assembled in Dubai.",
    intro:
      "Four designs around a 20cm die-cast Concorde in British Airways heritage livery. The only retired aircraft in the collection.",
    about:
      "Concorde carried British Airways passengers from 1976 until 2003, crossing the Atlantic at about twice the speed of sound. These are new display models of it, not parts or items from the aircraft itself.",
    giftNote:
      "This is the one to choose when you know someone loves aviation but not which airline they follow. It also suits anyone who flew on it, worked on it or watched it leave Heathrow.",
    updated: "2026-12-18",
  },
  {
    slug: "air-india",
    airline: "Air India",
    title: "Air India A350 Model Frames",
    heading: "Air India A350 frames.",
    description:
      "Framed Air India A350 die-cast models on white, purple, red or gold plaques. Hand-assembled to order in Dubai. Compare all four designs.",
    intro:
      "Four designs around a 20cm die-cast Air India A350, on white, deep purple, gold, and a red plaque marked Special Edition.",
    about:
      "Air India became the first Indian airline to fly the Airbus A350 when the type entered service in January 2024, wearing the airline's new livery. That makes it a current aircraft for today's crew as well as a collector's one.",
    giftNote:
      "Purple and gold sit closest to the airline's newer colours. White is the quietest choice for an office.",
    updated: "2026-12-18",
  },
  {
    slug: "british-airways",
    airline: "British Airways",
    title: "British Airways A380 Model Frames",
    heading: "British Airways A380 frames.",
    description:
      "Framed British Airways A380 die-cast models on red, white or navy plaques. Hand-assembled to order in Dubai. See all four designs.",
    intro:
      "Four designs around a 20cm die-cast British Airways A380: red, white and navy stripes, and a navy plaque marked Special Edition.",
    about:
      "British Airways received its first A380 in 2013 and flies the type from London Heathrow. Our British Airways Concorde designs are in the Concorde collection, so the two can be paired.",
    giftNote:
      "Navy is the most formal of the four and suits a retirement or an office. Red carries further across a larger room.",
    updated: "2026-12-18",
  },
  {
    slug: "lufthansa",
    airline: "Lufthansa",
    title: "Lufthansa A380 Model Frames",
    heading: "Lufthansa A380 frames.",
    description:
      "Framed Lufthansa A380 die-cast models on gold, navy, white or charcoal plaques. Hand-assembled to order in Dubai. Compare all four designs.",
    intro:
      "Four designs around a 20cm die-cast Lufthansa A380, on gold, navy, white and charcoal.",
    about:
      "Lufthansa introduced the A380 in 2010, parked the fleet in 2020 and brought it back into service from Munich in 2023. Our model shows it in the airline's current blue and white livery.",
    giftNote:
      "Gold is the boldest design. Charcoal is the one to choose for a dark shelf or a study.",
    updated: "2026-12-18",
  },
];

export const getCollection = (slug: string) => COLLECTIONS.find((c) => c.slug === slug);
export const collectionFor = (product: Product) =>
  COLLECTIONS.find((c) => c.airline === product.airline);
export const collectionProducts = (c: Collection) =>
  PRODUCTS.filter((p) => p.airline === c.airline);
