import { LandingPage } from "@/components/content/LandingPage";
import { landingMetadata } from "@/lib/page-metadata";

const PATH = "/delivery-and-ordering";

export const metadata = landingMetadata(PATH);

export default function Page() {
  return <LandingPage path={PATH} />;
}
