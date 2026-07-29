// Real business config — sourced from docs/PRD.md and docs/context_document.md.
// Do not hardcode invented numbers here; every value must trace back to a confirmed doc.

export const SITE = {
  name: "The Aviator's Keep",
  shortName: "TAK",
  whatsappNumber: "971585718144", // confirmed in PRD.md
  instagramHandle: "real.takstudio",
  instagramUrl: "https://instagram.com/real.takstudio",
  location: "Dubai, UAE",
  standardPriceAED: 250,
  customizationAddOnAED: 50,
  depositAED: 50,
  shippingUAEAED: 20,
} as const;

export function waLink(message: string) {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const WA_MESSAGES = {
  generic: "Hi! I'd love to know more about The Aviator's Keep frames.",
  product: (name: string) => `Hi! I'm interested in the ${name} frame.`,
  footer: "Hi! I've got a question about ordering a frame.",
  corporate:
    "Hi! I'd like to talk about a bulk or corporate order for The Aviator's Keep frames.",
  cart: (lines: string[], total: number) =>
    `Hi! I'd like to order the following from The Aviator's Keep:\n\n${lines.join(
      "\n"
    )}\n\nTotal: ${total} AED. Can we confirm details here?`,
} as const;
