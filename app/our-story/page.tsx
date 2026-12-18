import type { Metadata } from "next";
import { SITE } from "@/data/site";
import { OurStoryClient } from "@/components/story/OurStoryClient";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Why The Aviator's Keep exists, and how every frame actually gets made — the plaque, the mount and the finish, done by hand in Dubai.",
  alternates: { canonical: "/our-story" },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_AE",
    title: "Our Story",
    description:
      "How every Aviator's Keep frame actually gets made — by hand, in Dubai.",
    url: "/our-story",
  },
};

export default function OurStoryPage() {
  return <OurStoryClient />;
}
