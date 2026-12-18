// Real business config — sourced from docs/PRD.md and docs/context_document.md.
// Do not hardcode invented numbers here; every value must trace back to a confirmed doc.

// The canonical origin, used for metadataBase, the sitemap, robots.txt and every
// absolute Open Graph URL. Set NEXT_PUBLIC_SITE_URL in the deployment environment;
// the localhost fallback is for `npm run dev` only. If it is ever unset in
// production, every share-preview image silently points at localhost.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3001";

export const SITE = {
  name: "The Aviator's Keep",
  shortName: "TAK",
  whatsappNumber: "971585718144", // confirmed in PRD.md
  instagramHandle: "real.takstudio",
  instagramUrl: "https://instagram.com/real.takstudio",
  location: "Dubai, UAE",
  standardPriceAED: 300,
  customizationAddOnAED: 50,
  depositAED: 50,
  // Outer size of every frame, in centimetres.
  frameCm: { width: 27, height: 27, depth: 10 },
  leadTime: "24 to 48 hours",
  pickupArea: "BurJuman, Dubai",
} as const;

export const FRAME_SIZE = `${SITE.frameCm.width} x ${SITE.frameCm.height} x ${SITE.frameCm.depth} cm`;

// The same WhatsApp number every order link uses, formatted to be read.
export const VISIBLE_PHONE = "+971 58 571 8144";

export function waLink(message: string) {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const WA_MESSAGES = {
  generic: "Hi! I'd love to know more about The Aviator's Keep frames.",
  // Includes the product page link last on its own line — WhatsApp renders
  // a link preview (title + image) for it from the page's Open Graph tags,
  // so the recipient sees the piece without any attachment needed.
  product: (name: string, variantLabel: string, priceAED: number, url: string) =>
    `Hi! I'd like to order the ${name} (${variantLabel}) — ${priceAED} AED.\n\n${url}`,
  footer: "Hi! I've got a question about ordering a frame.",
  corporate:
    "Hi! I'd like to talk about a bulk or corporate order for The Aviator's Keep frames.",
  // Used when the corporate form cannot email: the enquiry still reaches us.
  corporateEnquiry: (f: { name: string; company: string; email: string; phone: string; details: string }) =>
    `Hi! I'd like to talk about a corporate order.\n\nName: ${f.name}\nCompany: ${f.company || "-"}\nEmail: ${f.email}\nPhone: ${f.phone || "-"}\n\n${f.details}`,
  cart: (lines: string[], total: number, urls: string[]) =>
    `Hi! I'd like to order the following from The Aviator's Keep:\n\n${lines.join(
      "\n"
    )}\n\nTotal: ${total} AED.\n\n${urls.join("\n")}\n\nCan we confirm details here?`,
  customPlaque: (name: string, plaqueText: string) =>
    `Hi! I'd like to order the ${name} with a customized plaque.\n\nText I'd like on it: "${plaqueText}"`,
  deepCustomization: (name: string) =>
    `Hi! I'd like to go beyond the standard plaque text on the ${name} — could we talk through a fully custom layout?`,
} as const;
