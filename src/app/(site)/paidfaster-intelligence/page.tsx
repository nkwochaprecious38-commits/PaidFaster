import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { Icon } from "@/components/Icon";
import { PillField } from "@/components/Decor";
export const metadata = { title: "PaidFaster Intelligence", description: "AI that reads your receivables data, drafts follow-ups and answers questions, without inventing numbers." };
const ITEMS = [
  { t: "Insights Agent", d: "Ask a question in plain English. The agent receives your computed metrics, aging and top debtors, and answers from those facts.", i: "spark" },
  { t: "Collections drafts", d: "Generate a reminder for any overdue invoice. Output is schema-validated before it reaches you.", i: "mail" },
  { t: "Deterministic core", d: "Balances, DSO, aging and payment matching are plain code. AI explains and drafts; it never calculates.", i: "shield" },
  { t: "Usage you can see", d: "Every AI action counts against your plan's monthly allowance, visible on the Billing page.", i: "chart" },
];
export default function Page() {
  return (
    <SiteShell tone="light">
      <section className="py-20 md:py-28"><div className="container-x grid items-center gap-10 lg:grid-cols-2">
        <div><span className="chip bg-white">PaidFaster Intelligence</span>
          <h1 className="display mt-8 text-[44px] sm:text-[60px]">AI that works <span className="text-indigo">alongside your team,</span> not instead of it.</h1>
          <p className="mt-8 max-w-[520px] text-[19px] leading-relaxed text-navy/70">Intelligence runs on your own receivables data. It drafts, summarises and answers, while every figure stays deterministic and auditable.</p>
          <div className="mt-10 flex max-w-[270px] flex-col gap-4"><Link href="/signup" className="btn btn-primary">Get started</Link><Link href="/login" className="btn btn-dark">Sign in</Link></div></div>
        <div className="relative mx-auto aspect-square w-full max-w-[480px]"><PillField className="floaty absolute inset-0 h-full w-full" /></div></div></section>
      <section className="bg-indigo-50 py-24"><div className="container-x grid gap-6 md:grid-cols-2">{ITEMS.map((i) => (
        <div key={i.t} className="card p-8"><span className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo text-white"><Icon n={i.i} className="h-6 w-6" /></span><h2 className="mt-6 text-[22px] font-medium">{i.t}</h2><p className="mt-2 text-[16px] leading-relaxed text-navy/65">{i.d}</p></div>))}</div></section>
    </SiteShell>
  );
}
