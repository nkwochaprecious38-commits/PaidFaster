import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { RoiCalculator } from "@/components/RoiCalculator";
import { Faq } from "@/components/Faq";
import { Icon } from "@/components/Icon";
import { PLANS, PAID_PLANS } from "@/lib/plans";
import { FAQ } from "@/lib/faq";
import { supabaseServer } from "@/lib/supabase/server";

export const metadata = { title: "Pricing", description: "Simple, transparent pricing. Start free, upgrade as your receivables grow." };

export default async function Pricing() {
  let signedIn = false;
  try { signedIn = !!(await (await supabaseServer()).auth.getUser()).data.user; } catch {}
  const cta = (id: string) => (signedIn ? `/billing?plan=${id}` : `/signup?plan=${id}`);
  return (
    <SiteShell>
      <section className="relative overflow-hidden pb-20 pt-20 text-center md:pt-28">
        <h1 className="display text-[48px] text-indigo sm:text-[72px] lg:text-[88px]">Simple, transparent pricing</h1>
        <p className="mt-6 text-[17px] text-navy/70">Start free. Upgrade as your receivables grow. Cancel any time.</p>
      </section>
      <section className="pb-24">
        <div className="container-x grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {(["free", ...PAID_PLANS] as const).map((id) => {
            const p = PLANS[id]; const hot = id === "grow";
            return (
              <div key={id} className={`relative flex flex-col rounded-3xl p-7 shadow-card ${hot ? "bg-navy text-white" : "bg-white"}`}>
                {hot && <span className="absolute right-5 top-5 rounded-pill bg-indigo px-3 py-1 text-xs text-white">Most popular</span>}
                <span className={`mb-5 flex h-11 w-11 items-center justify-center rounded-xl ${hot ? "bg-indigo text-white" : "bg-indigo-50 text-indigo"}`}><Icon n={["spark", "chart", "bolt", "shield"][["free", "starter", "grow", "scale"].indexOf(id)]} /></span>
                <h2 className="text-[22px] font-medium">{p.name}</h2>
                <p className={`mt-1 min-h-[44px] text-[15px] ${hot ? "text-white/65" : "text-navy/60"}`}>{p.blurb}</p>
                <p className="mt-5"><span className="text-[46px] leading-none">${p.price}</span><span className={`ml-1 text-[15px] ${hot ? "text-white/60" : "text-navy/55"}`}>/ month</span></p>
                <Link href={id === "free" ? (signedIn ? "/dashboard" : "/signup") : cta(id)} className={`btn mt-6 w-full ${hot ? "btn-primary" : id === "free" ? "btn-white border border-navy/15" : "btn-primary"}`}>{id === "free" ? "Start for free" : "Get started"}</Link>
                <p className={`mb-4 mt-8 text-[15px] ${hot ? "text-white/65" : "text-navy/55"}`}>{p.lead}</p>
                <ul className="space-y-3">{p.features.map((f) => <li key={f} className="flex gap-3 text-[15px] leading-snug"><Icon n="check" className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />{f}</li>)}</ul>
              </div>
            );
          })}
        </div>
        <p className="container-x mt-8 text-center text-[14px] text-navy/55">Prices in USD, billed monthly through secure Stripe checkout. Plan access activates after Stripe confirms payment.</p>
      </section>
      <section className="bg-indigo py-16 text-center text-white">
        <h2 className="px-5 text-[30px] font-normal md:text-[38px]">Need something custom? Tell us about your team.</h2>
        <Link href="/contact" className="mx-auto mt-8 inline-flex items-center gap-4 rounded-pill bg-navy py-2 pl-6 pr-2 text-[15px]">Talk to us <span className="rounded-pill bg-white px-5 py-2 text-navy">Contact</span></Link>
      </section>
      <section id="roi-calculator" className="bg-indigo-50 py-24"><div className="container-x"><RoiCalculator /></div></section>
      <section className="bg-white py-24"><div className="container-x"><h2 className="display mb-12 text-center text-[34px] md:text-[42px]">Pricing questions</h2><Faq items={FAQ} /></div></section>
    </SiteShell>
  );
}
