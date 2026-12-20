import { SiteShell } from "@/components/SiteShell";
import { RoiCalculator } from "@/components/RoiCalculator";
export const metadata = { title: "ROI calculator", description: "Estimate the cash and time you could recover with faster collections." };
export default function Page() {
  return (<SiteShell><section className="bg-indigo-50 py-20 md:py-28"><div className="container-x"><RoiCalculator /></div></section></SiteShell>);
}
