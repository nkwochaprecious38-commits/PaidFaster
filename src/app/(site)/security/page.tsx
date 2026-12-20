import { SiteShell } from "@/components/SiteShell";
import { Icon } from "@/components/Icon";
export const metadata = { title: "Security", description: "How PaidFaster protects your receivables data." };
const I = [
  ["shield", "Row-level security", "Every table is protected by PostgreSQL row-level security policies. Your records are readable and writable only by your account."],
  ["card", "Payments on Stripe", "Plan checkout happens on Stripe-hosted pages. Card details never touch PaidFaster."],
  ["check", "Verified billing", "Plan access is granted only after a signed Stripe webhook is verified, never from a browser redirect."],
  ["link", "Encryption in transit", "All traffic to PaidFaster and our database provider uses TLS."],
  ["users", "Scoped credentials", "Privileged keys live only on the server. The browser only ever holds a public, RLS-restricted key."],
  ["spark", "Responsible AI", "AI sees only the minimum data needed for the request, returns validated structured output, and never computes your figures."],
];
export default function Page() {
  return (
    <SiteShell>
      <section className="py-20 md:py-28"><div className="container-x"><span className="chip bg-white">Security</span><h1 className="display mt-8 max-w-[800px] text-[44px] sm:text-[64px]">Your receivables data, <span className="text-indigo">protected by design.</span></h1></div></section>
      <section className="bg-indigo-50 py-24"><div className="container-x grid gap-6 md:grid-cols-2 lg:grid-cols-3">{I.map(([i, t, d]) => (
        <div key={t} className="card p-8"><span className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo"><Icon n={i} className="h-6 w-6" /></span><h2 className="mt-6 text-[20px] font-medium">{t}</h2><p className="mt-2 text-[15px] leading-relaxed text-navy/65">{d}</p></div>))}</div>
        <p className="container-x mt-10 text-[14px] text-navy/55">PaidFaster has not yet completed a third-party audit such as SOC 2. We will publish certifications here when we hold them.</p></section>
    </SiteShell>
  );
}
