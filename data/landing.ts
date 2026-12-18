import { PRODUCTS } from "./products";
import { FRAME_SIZE, SITE } from "./site";

// Content pages. One page per question people ask, not one per keyword: two
// phrases that bring up the same Google results share a page here.

const standard = `${SITE.standardPriceAED} AED`;
const customised = `${SITE.standardPriceAED + SITE.customizationAddOnAED} AED`;
const deposit = `${SITE.depositAED} AED`;
const liveries = Array.from(new Set(PRODUCTS.map((p) => p.airline)));
const liveryList = `${liveries.slice(0, -1).join(", ")} and ${liveries.at(-1)}`;

export interface LandingLink {
  label: string;
  href: string;
}

export interface LandingSection {
  heading: string;
  body?: string[];
  list?: { term: string; text: string; href?: string }[];
  ordered?: boolean;
  table?: { head: string[]; rows: string[][] };
}

export interface Landing {
  path: string;
  crumb: string;
  eyebrow: string;
  heading: string;
  title: string; // <title>, without the brand suffix
  description: string;
  lead: string;
  picks: { heading: string; slugs: string[] };
  facts?: boolean; // show the price, size and delivery table
  sections: LandingSection[];
  faqs: { q: string; a: string }[];
  related: LandingLink[];
  article?: boolean;
  published: string;
  updated: string; // change only when the words on the page change
}

export const FACTS: [string, string][] = [
  ["Price", `${standard}, or ${customised} with a customised plaque`],
  ["Model", "20cm die-cast aircraft"],
  ["Frame", `Wooden shadow box behind glass, ${FRAME_SIZE}`],
  ["Ready in", `${SITE.leadTime} after the ${deposit} deposit`],
  ["Collection", `Free from ${SITE.pickupArea}`],
  ["Delivery", "Across the UAE by courier, charged at cost"],
  ["Other countries", "Ask on WhatsApp for a courier quote before you pay"],
  ["How to order", "On WhatsApp"],
];

const abroad = {
  q: "Can you send a frame to Saudi Arabia, Qatar or another Gulf country?",
  a: "Ask us on WhatsApp before you order. We will check the courier and the cost for your address first, so you know the full price before paying a deposit.",
};

export const LANDINGS: Landing[] = [
  {
    path: "/pilot-gifts",
    crumb: "Pilot gifts",
    eyebrow: "Pilot and aviation gifts",
    heading: "A gift for the person who flies.",
    title: "Pilot & Aviation Gifts in Dubai, UAE",
    description: `Pilot gifts made in Dubai: framed die-cast airliners in ${liveries.length} liveries, ${standard}, ready ${SITE.leadTime} after deposit. Names and dates can be added.`,
    lead: `The Aviator's Keep makes framed die-cast airliners as gifts for pilots, cabin crew and aviation enthusiasts. Each one is hand-assembled to order in Dubai, costs ${standard}, and is ready ${SITE.leadTime} after a ${deposit} deposit.`,
    picks: {
      heading: "A few to start with",
      slugs: ["emirates-a380-crimson", "etihad-a380", "flydubai-737-max-navy", "saudia-787", "air-arabia-a320-heritage-red", "concorde-red"],
    },
    facts: true,
    sections: [
      {
        heading: "Choose by occasion",
        list: [
          { term: "Retirement", text: "The aircraft they flew last or longest, with their years on the plaque.", href: "/pilot-gifts/retirement" },
          { term: "Graduation, first solo or captain upgrade", text: "The airliner they are working towards, or the one they now command.", href: "/pilot-gifts/graduation" },
          { term: "Cabin crew", text: "For joining, leaving or a milestone year with an airline.", href: "/guides/gifts-for-cabin-crew" },
          { term: "Aviation enthusiasts", text: "Concorde is the safe choice when you do not know which airline they follow.", href: "/collections/concorde" },
          { term: "Teams and companies", text: "Service awards, client gifts and event orders.", href: "/corporate" },
        ],
      },
      {
        heading: "Get the aircraft right first",
        body: [
          "Pilots notice the type before anything else. A pilot who flies the 737 will be pleased by a 737 and politely puzzled by an A380. Ask a colleague or partner which aircraft they fly now, or look for it in their photos.",
          "Then choose the airline. After that, background colour is only a matter of the room it will hang in.",
        ],
      },
      {
        heading: "Make it personal",
        body: [
          `A customised plaque adds ${SITE.customizationAddOnAED} AED. You can change the background, the text and where the text sits. A name, a date, a route or a flight number is usually enough.`,
          "We send photos of the finished frame for your approval before it leaves us.",
        ],
      },
      {
        heading: "Is this aviation memorabilia?",
        body: [
          "It is a new display piece, made to mark a memory. It is not a used aircraft part, an airline uniform item or a vintage collectible. If you want something that has flown, look for a dealer who can show where the part came from.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is a good gift for a pilot?",
        a: "One that refers to their own flying: the aircraft type they fly, the airline they fly for, or a date that mattered. Headsets and other cockpit equipment are personal choices, so those are better bought with them than for them.",
      },
      {
        q: "Which airlines can you frame?",
        a: `The current liveries are ${liveryList}. If you need another one, ask on WhatsApp before you order.`,
      },
      {
        q: "Can I get a pilot gift in Dubai at short notice?",
        a: `Frames are made to order and are ready ${SITE.leadTime} after the deposit. You can collect from ${SITE.pickupArea}. Tell us your date first and we will say whether we can meet it.`,
      },
      abroad,
    ],
    related: [
      { label: "How to choose a gift for a pilot", href: "/guides/how-to-choose-a-pilot-gift" },
      { label: "Delivery and ordering", href: "/delivery-and-ordering" },
      { label: "See all frames", href: "/catalog" },
    ],
    published: "2026-12-18",
    updated: "2026-12-18",
  },
  {
    path: "/pilot-gifts/retirement",
    crumb: "Pilot retirement gifts",
    eyebrow: "Retirement",
    heading: "For the last flight, and all the ones before it.",
    title: "Pilot Retirement Gifts, Framed & Personalised",
    description: `Retirement gifts for pilots: their aircraft, framed, with name, years and final flight on the plaque. Made in Dubai, ${customised} customised.`,
    lead: `A good retirement gift for a pilot names the aircraft and the years. We frame a 20cm die-cast model of the airliner they flew, and can put their name, dates and final flight number on the plaque for ${customised} in total.`,
    picks: {
      heading: "Frames that suit a retirement",
      slugs: ["british-airways-a380-navy", "emirates-a380-white", "lufthansa-a380-charcoal", "etihad-a380", "saudia-787", "concorde-navy"],
    },
    sections: [
      {
        heading: "Which aircraft to choose",
        body: ["Most long careers cover several types. Three are worth asking about:"],
        list: [
          { term: "The last one", text: "The type on their final roster. The usual choice, and the easiest to confirm." },
          { term: "The longest one", text: "The type with most of their hours. Often the one they talk about." },
          { term: "The first command", text: "The aircraft they were flying when they became a captain." },
        ],
      },
      {
        heading: "What to write on the plaque",
        body: ["Keep it short enough to read from across a room. These are patterns to adapt, not real customers:"],
        list: [
          { term: "Name and years", text: "Captain A. Rahman, 1994 to 2026" },
          { term: "The final flight", text: "Final flight, LHR to DXB, 14 March 2026" },
          { term: "From the crew", text: "With thanks from everyone on the A380 fleet" },
        ],
      },
      {
        heading: "Giving it as a group",
        body: [
          `A customised frame is ${customised}. Split between ten colleagues, that is ${(SITE.standardPriceAED + SITE.customizationAddOnAED) / 10} AED each. One person orders on WhatsApp and approves the photos for the group.`,
          "For several retirements a year, or for a company recognition programme, use the corporate page so that the designs stay consistent.",
        ],
      },
      {
        heading: "When to order",
        body: [
          `Frames are ready ${SITE.leadTime} after the deposit, but agreeing the wording takes longer than people expect. Start about a week before the last flight or the dinner. Check the spelling of the name, the dates and the flight number with someone who has the roster.`,
        ],
      },
    ],
    faqs: [
      {
        q: "What do you give a pilot who is retiring?",
        a: "Something that records the career: the aircraft they flew, with their name and years. A framed model, a logbook-style print or a signed photograph from the crew all work, because they are about that person and not about flying in general.",
      },
      {
        q: "Can you put a flight number and date on the frame?",
        a: `Yes. That is a customised plaque, which makes the total ${customised}. You see photos of the finished frame before it leaves us.`,
      },
      {
        q: "What if they flew an aircraft you do not list?",
        a: "Ask on WhatsApp first. A customised plaque changes the background and the words, but not the model. Choosing a different type they also flew is better than framing one they never did.",
      },
    ],
    related: [
      { label: "All pilot gifts", href: "/pilot-gifts" },
      { label: "Corporate and team orders", href: "/corporate" },
      { label: "Delivery and ordering", href: "/delivery-and-ordering" },
    ],
    published: "2026-12-18",
    updated: "2026-12-18",
  },
  {
    path: "/pilot-gifts/graduation",
    crumb: "Graduation and captain upgrade gifts",
    eyebrow: "Graduation and upgrades",
    heading: "New wings. New stripes.",
    title: "Pilot Graduation & Captain Upgrade Gifts",
    description: `Gifts for a first solo, flight school graduation, type rating or captain upgrade. A framed airliner with their name and date, made in Dubai.`,
    lead: `For a new pilot, frame the airliner they are working towards. For a new captain, frame the one they now command. Both are ${standard}, or ${customised} with their name and date on the plaque.`,
    picks: {
      heading: "Frames that suit a milestone",
      slugs: ["flydubai-737-max-white-blue", "air-arabia-a320-white", "emirates-a380-crimson", "air-india-a350-white", "saudia-787", "etihad-a380"],
    },
    sections: [
      {
        heading: "Match the gift to the milestone",
        list: [
          { term: "First solo", text: "The date is the gift. Put it on the plaque with the airfield code. We do not make training aircraft such as the Cessna 172, so choose the airliner they dream about." },
          { term: "Flight school graduation", text: "The airline they hope to join, or the one that has just hired them." },
          { term: "Type rating or first airline job", text: "The exact type they qualified on. This is the moment when the model matters most." },
          { term: "Captain upgrade", text: "The aircraft of their first command, with the date of the upgrade." },
        ],
      },
      {
        heading: "Plaque wording that ages well",
        body: ["Write what happened and when. These are patterns to adapt, not real customers:"],
        list: [
          { term: "First solo", text: "First solo, OMRK, 3 May 2026" },
          { term: "Graduation", text: "Sara Khan, commercial pilot, class of 2026" },
          { term: "Captain upgrade", text: "First command, A320, 21 September 2026" },
        ],
      },
      {
        heading: "If you do not know their airline yet",
        body: [
          "Wait for the offer letter, or choose Concorde. It belongs to no current airline, so it will not look out of place whoever hires them.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is a good gift for a graduating pilot?",
        a: "Something that marks the date, or something they will need anyway and have asked for. A framed aircraft with their name and graduation date covers the first. For equipment such as a headset, ask which one they want.",
      },
      {
        q: "What do you give someone who has just become a captain?",
        a: "The aircraft of their first command is the most specific choice. Add the date of the upgrade and the type, and keep the wording short.",
      },
      {
        q: "How long does a personalised frame take?",
        a: `It is ready ${SITE.leadTime} after the ${deposit} deposit, once the wording is agreed. If you have a ceremony date, send it in your first message.`,
      },
    ],
    related: [
      { label: "All pilot gifts", href: "/pilot-gifts" },
      { label: "How to choose a gift for a pilot", href: "/guides/how-to-choose-a-pilot-gift" },
      { label: "See all frames", href: "/catalog" },
    ],
    published: "2026-12-18",
    updated: "2026-12-18",
  },
  {
    path: "/guides/how-to-choose-a-pilot-gift",
    crumb: "How to choose a pilot gift",
    eyebrow: "Guide",
    heading: "What to buy a pilot.",
    title: "What to Buy a Pilot: How to Choose a Gift",
    description:
      "How to choose a gift for a pilot: which kinds work, which to leave to them, and the questions to ask first. Written by a Dubai aviation frame maker.",
    lead: "Buy something tied to their own flying, or something they have asked for. Avoid cockpit equipment you have chosen for them, and avoid anything that only says they like planes. We make framed aircraft, so we have an interest here, but a frame is not always the right answer.",
    picks: {
      heading: "If a frame is the right answer",
      slugs: ["emirates-a380-scarlet", "flydubai-737-max-navy", "concorde-white-navy"],
    },
    sections: [
      {
        heading: "Four kinds of pilot gift",
        table: {
          head: ["Kind", "Good when", "Watch out for"],
          rows: [
            ["Equipment: headsets, flight bags, torches", "They told you the exact model", "Pilots are particular, and an airline may supply or restrict it"],
            ["Display pieces: framed models, prints, route maps", "You know the aircraft type or a date that matters", "The wrong aircraft type is worse than none"],
            ["Experiences: simulator sessions, scenic flights", "They are training, or not yet flying", "An airline pilot may not want a simulator on a day off"],
            ["Everyday items: travel mugs, books, watches", "The budget is small or you do not know them well", "Novelty items are often never used"],
          ],
        },
      },
      {
        heading: "Five questions to answer first",
        ordered: true,
        list: [
          { term: "What do they fly now?", text: "The type, not only the airline." },
          { term: "Is there a date to mark?", text: "A first solo, a command, a last flight." },
          { term: "Where will it live?", text: "A shelf, an office, or a suitcase between rosters." },
          { term: "Who is it from?", text: "A group gift can carry a message that one person's gift cannot." },
          { term: "When do you need it?", text: "Personalised pieces need time to agree the wording." },
        ],
      },
      {
        heading: "Different pilots, different gifts",
        list: [
          { term: "Student pilots", text: "Something that marks progress.", href: "/pilot-gifts/graduation" },
          { term: "New captains", text: "The aircraft of their first command.", href: "/pilot-gifts/graduation" },
          { term: "Retiring captains", text: "The career, with names and years.", href: "/pilot-gifts/retirement" },
          { term: "Cabin crew", text: "Useful on the road, or personal at home.", href: "/guides/gifts-for-cabin-crew" },
        ],
      },
    ],
    faqs: [
      {
        q: "Can pilots accept gifts from passengers?",
        a: "It depends on the airline, because each one sets its own policy. A thank-you card is the safest thing to hand over on board. Gifts from family, friends and colleagues are a private matter.",
      },
      {
        q: "What should I not buy a pilot?",
        a: "Avoid safety equipment or a headset they did not ask for, and models of an aircraft they have never flown. Both are easy mistakes to make with good intentions.",
      },
      {
        q: "What should I buy someone who wants to be a pilot?",
        a: "A trial flying lesson or a simulator session tells them whether they enjoy it. A framed aircraft works as a goal on the wall if they have already decided.",
      },
    ],
    related: [
      { label: "Pilot and aviation gifts", href: "/pilot-gifts" },
      { label: "Pilot retirement gifts", href: "/pilot-gifts/retirement" },
      { label: "Graduation and captain upgrade gifts", href: "/pilot-gifts/graduation" },
    ],
    article: true,
    published: "2026-12-18",
    updated: "2026-12-18",
  },
  {
    path: "/guides/gifts-for-cabin-crew",
    crumb: "Gifts for cabin crew",
    eyebrow: "Guide",
    heading: "Gifts for cabin crew.",
    title: "Gifts for Cabin Crew & Flight Attendants",
    description:
      "Gift ideas for cabin crew and flight attendants: what suits life on a roster, what marks a milestone, and what to avoid. From a Dubai aviation studio.",
    lead: "Cabin crew live out of a suitcase, so the best gifts are either small and useful on a layover, or personal and kept at home. Decide which of the two you are buying before you look at anything.",
    picks: {
      heading: "For the wall at home",
      slugs: ["etihad-a380", "emirates-a380-emerald", "air-arabia-a320-cream"],
    },
    sections: [
      {
        heading: "Useful on the road",
        list: [
          { term: "Sleep", text: "A good eye mask or earplugs, for daytime rest in hotels." },
          { term: "Recovery", text: "Hand cream, a refillable bottle or compression socks. Cabin air is dry and the hours are spent standing." },
          { term: "Packing", text: "Packing cubes or a small wash bag. Check the size against what they already carry." },
        ],
      },
      {
        heading: "Worth keeping at home",
        body: [
          "Milestones deserve something that stays put: the day they earned their wings, five or ten years with an airline, or the day they left it. A framed model of the aircraft they worked on does this well, especially with a joining date on the plaque.",
          `Ours is ${FRAME_SIZE}, so it fits a shelf in shared accommodation as well as a wall.`,
        ],
      },
      {
        heading: "What to avoid",
        body: [
          "Skip strong perfume, heavy items and anything fragile that has to travel. Do not buy uniform accessories, because airlines set strict rules about what can be worn.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is a good gift for a flight attendant?",
        a: "For every day, something small that helps them rest or pack. For a milestone, something that names their airline, aircraft and dates.",
      },
      {
        q: "What can I give the crew on my flight?",
        a: "A short thank-you note, or sealed sweets from a shop if the airline allows it. Policies differ between airlines, so hand it over at boarding and do not mind if they say no.",
      },
      {
        q: "What is a good leaving gift for cabin crew?",
        a: `The aircraft they worked on, with their years at the airline. A customised frame is ${customised}, which is easy to split between a group.`,
      },
    ],
    related: [
      { label: "Pilot and aviation gifts", href: "/pilot-gifts" },
      { label: "Corporate and team orders", href: "/corporate" },
      { label: "See all frames", href: "/catalog" },
    ],
    article: true,
    published: "2026-12-18",
    updated: "2026-12-18",
  },
  {
    path: "/delivery-and-ordering",
    crumb: "Delivery and ordering",
    eyebrow: "Delivery and ordering",
    heading: "How to order a frame.",
    title: "Delivery, Ordering & Personalisation",
    description: `How to order from The Aviator's Keep: ${standard}, ${deposit} deposit on WhatsApp, ready in ${SITE.leadTime}. Collect at BurJuman or have it delivered in the UAE.`,
    lead: `You order on WhatsApp and pay a ${deposit} deposit. Your frame is ready ${SITE.leadTime} later. You can collect it free from ${SITE.pickupArea}, or have it delivered in the UAE at courier cost.`,
    picks: {
      heading: "Not chosen yet?",
      slugs: ["emirates-a380-crimson", "saudia-787", "concorde-red"],
    },
    facts: true,
    sections: [
      {
        heading: "Ordering, step by step",
        ordered: true,
        list: [
          { term: "Pick a design", text: "Add it to the cart, or message us from its page.", href: "/catalog" },
          { term: "Confirm on WhatsApp", text: "We agree the design, any wording, and collection or delivery. The website takes no payment." },
          { term: `Pay the ${deposit} deposit`, text: "This starts the build." },
          { term: "Approve the photos", text: "We photograph the finished frame and send it to you." },
          { term: "Pay the balance", text: `${SITE.standardPriceAED - SITE.depositAED} AED for a standard frame, or ${SITE.standardPriceAED + SITE.customizationAddOnAED - SITE.depositAED} AED for a customised one, plus courier cost if you want delivery.` },
        ],
      },
    ],
    faqs: [
      {
        q: "Where do I collect my order?",
        a: `From ${SITE.pickupArea}. Collection is free, and we agree the time on WhatsApp.`,
      },
      {
        q: "How much is delivery in the UAE?",
        a: "It depends on your address. We quote the courier's price on WhatsApp and add no markup.",
      },
      abroad,
      {
        q: "What can be personalised?",
        a: `The plaque: its background, its text and where the text sits. This adds ${SITE.customizationAddOnAED} AED. The aircraft model and the size of the frame stay the same.`,
      },
      {
        q: "Can I order several frames for a company?",
        a: "Yes. Send the quantity, the occasion and the date through the corporate page or on WhatsApp.",
      },
    ],
    related: [
      { label: "Pilot and aviation gifts", href: "/pilot-gifts" },
      { label: "Corporate and team orders", href: "/corporate" },
      { label: "Our story", href: "/our-story" },
    ],
    published: "2026-12-18",
    updated: "2026-12-18",
  },
];

export function getLanding(path: string) {
  return LANDINGS.find((l) => l.path === path);
}
