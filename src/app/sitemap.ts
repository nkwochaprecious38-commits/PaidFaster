import type { MetadataRoute } from "next";
import { FEATURES, SOLUTIONS } from "@/lib/pages";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
  const paths = ["", "/pricing", "/integrations", "/paidfaster-intelligence", "/roi-calculator", "/about", "/contact", "/security", "/terms", "/privacy", ...Object.values(FEATURES).map((f) => "/" + f.slug), ...Object.values(SOLUTIONS).map((s) => "/" + s.slug)];
  return paths.map((p) => ({ url: base + p }));
}
