import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { FeaturePage } from "@/components/FeaturePage";
import { FEATURES } from "@/lib/pages";
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(FEATURES).map((slug) => ({ slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const d = FEATURES[(await params).slug]; return d ? { title: d.badge, description: d.meta } : {};
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const d = FEATURES[(await params).slug]; if (!d) notFound(); return <FeaturePage d={d} />;
}
