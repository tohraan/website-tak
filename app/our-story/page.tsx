import type { Metadata } from "next";
import { OurStoryClient } from "@/components/story/OurStoryClient";

export const metadata: Metadata = {
  title: "Our Story | The Aviator's Keep",
  description:
    "Why TAK exists, and how every hand-assembled frame actually gets made.",
};

export default function OurStoryPage() {
  return <OurStoryClient />;
}
