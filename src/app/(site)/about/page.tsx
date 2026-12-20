import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { Icon } from "@/components/Icon";
export const metadata = { title: "About us", description: "Why PaidFaster exists and what we believe about getting paid." };
export default function Page() {
  return (
    <SiteShell>
      <section className="py-20 md:py-28"><div className="container-x"><span className="chip bg-white">About us</span>
        <h1 className="display mt-8 max-w-[900px] text-[44px] sm:text-[68px]">We believe getting paid should <span className="text-indigo">strengthen</span> a relationship, not strain it.</h1></div></section>
      <section className="bg-indigo-50 py-24"><div className="container-x grid gap-6 md:grid-cols-3">
        {[["users", "Relationships first", "Collections done well keeps customers. Every feature is designed around the conversation, not just the invoice."], ["shield", "Numbers you can trust", "Every figure in PaidFaster is calculated by tested code. AI is used for language, never for arithmetic."], ["bolt", "Fast to value", "Import your invoices and see your aging and DSO in minutes, with no consultants or lengthy setup."]].map(([i, t, d]) => (
          <div key={t} className="card p-8"><span className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo text-white"><Icon n={i} className="h-6 w-6" /></span><h2 className="mt-6 text-[22px] font-medium">{t}</h2><p className="mt-2 text-[16px] leading-relaxed text-navy/65">{d}</p></div>))}</div></section>
      <section className="bg-navy py-20 text-center text-white"><h2 className="text-[34px] font-normal">Come collect smarter with us.</h2><div className="mt-8 flex justify-center gap-3"><Link href="/signup" className="btn btn-primary">Get started</Link><Link href="/contact" className="btn btn-white">Contact us</Link></div></section>
    </SiteShell>
  );
}
