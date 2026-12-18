import { pageMetadata } from "@/lib/page-metadata";
import { OurStoryClient } from "@/components/story/OurStoryClient";

export const metadata = pageMetadata({
  title: "Our Story: How Our Aircraft Frames Are Made",
  description:
    "Why The Aviator's Keep exists, and how every frame actually gets made — the plaque, the mount and the finish, done by hand in Dubai.",
  path: "/our-story",
  image: "/opengraph-image.png",
});

export default function OurStoryPage() {
  return <OurStoryClient />;
}
