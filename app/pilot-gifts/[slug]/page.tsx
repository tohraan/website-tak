import type { Metadata } from "next";
import { LandingPage } from "@/components/content/LandingPage";
import { LANDINGS } from "@/data/landing";
import { landingMetadata } from "@/lib/page-metadata";

const BASE = "/pilot-gifts/";

// Anything not listed is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return LANDINGS.filter((l) => l.path.startsWith(BASE)).map((l) => ({
    slug: l.path.slice(BASE.length),
  }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return landingMetadata(BASE + (await params).slug);
}

export default async function Page({ params }: Props) {
  return <LandingPage path={BASE + (await params).slug} />;
}
