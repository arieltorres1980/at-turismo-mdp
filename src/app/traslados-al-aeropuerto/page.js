import LandingPage from "@/components/landing/LandingPage";
import { getLanding } from "@/lib/landings";
import { buildLandingMetadata } from "@/lib/seo";

const landing = getLanding("traslados-al-aeropuerto");

export const metadata = buildLandingMetadata(landing);

export default function Page() {
  return <LandingPage landing={landing} />;
}
