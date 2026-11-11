import LandingPage from "@/components/landing/LandingPage";
import { getLanding } from "@/lib/landings";
import { buildLandingMetadata } from "@/lib/seo";

const landing = getLanding("traslados-para-eventos-mar-del-plata");

export const metadata = buildLandingMetadata(landing);

export default function Page() {
  return <LandingPage landing={landing} />;
}
