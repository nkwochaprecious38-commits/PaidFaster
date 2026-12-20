import type { Metadata } from "next";
import "./globals.css";

const site = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: { default: "PaidFaster — Get paid faster with AI-powered collections", template: "%s · PaidFaster" },
  description: "PaidFaster is the accounts receivable platform for B2B finance teams: live AR analytics, AI-drafted collections, smart payment matching and a payments experience your customers trust.",
  openGraph: { title: "PaidFaster", description: "Get paid faster with AI-powered collections.", type: "website" },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}
