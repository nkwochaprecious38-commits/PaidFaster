import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { PillField, Burst, Halftone } from "@/components/Decor";
import { HomeTabs } from "@/components/HomeTabs";
import { Faq } from "@/components/Faq";
import { Icon } from "@/components/Icon";
import { Logo } from "@/components/Logo";
import { FAQ } from "@/lib/faq";

const ROWS = [
  { tag: "AR insights you can act on", title: "Instant answers on customer health, cash forecasts and where payments are slipping.", pts: ["Live DSO, overdue balance and collection rate", "Five-bucket aging so you see risk before it matures", "Insights Agent: ask in plain English, answered from your own data", "Top-debtor ranking with days overdue"], stat: ["5", "aging buckets, always live"], cta: ["Explore Insights", "/features/analytics"] },
  { tag: "Collections that scale", title: "A follow-up for every overdue invoice, written in the right tone for the moment.", pts: ["One-click AI drafts for each overdue account", "Tone adapts from gentle reminder to firm notice", "Activity timeline per customer, so history is never lost", "You approve every message before it goes out"], stat: ["1", "click from overdue to drafted"], cta: ["Explore Collections", "/features/cash-collection"] },
  { tag: "A payments experience", title: "A clear, trustworthy way for customers to settle what they owe.", pts: ["Per-customer ledgers of invoices and payments", "Payment methods recorded for every receipt", "Partial payments and overpayments handled correctly", "Secure, Stripe-hosted checkout for your PaidFaster plan"], stat: ["100%", "of payments tracked to an invoice or flagged"], cta: ["Explore Payments", "/features/payments"] },
  { tag: "Smart reconciliation", title: "Payments applied to the right invoices, with a reason you can read.", pts: ["Matches on invoice number found in the payment reference", "Falls back to a single exact-amount match", "Never guesses: ambiguous payments wait for a human", "Balances and statuses update instantly"], stat: ["0", "guessed matches, ever"], cta: ["Explore Cash App", "/features/cash-application"] },
  { tag: "Relationship context", title: "Every customer, invoice and conversation in one timeline.", pts: ["Customer records with payment terms and contacts", "Notes and reminders attached to the account", "Notifications when something needs your attention", "Built so finance, sales and success can all see the same story"], stat: ["1", "timeline per customer"], cta: ["See pricing", "/pricing"] },
];

export default function Home() {
  return (
    <SiteShell tone="dark">
      {/* 1 — hero */}
      <section className="dots relative overflow-hidden bg-navy pb-10 pt-32 text-white md:pt-40">
        <div className="container-x grid items-center gap-8 lg:grid-cols-[1.05fr_1fr]">
          <div className="rise">
            <span className="chip !border-indigo-400/60 !text-[#b4b3ff]">Accounts Receivable Platform</span>
            <h1 className="display mt-8 text-[44px] sm:text-[58px] lg:text-[68px]">AI-powered <span className="text-indigo-400">Collections</span><br />for faster cash flow and stronger relationships.</h1>
            <p className="mt-8 max-w-[520px] text-[19px] leading-relaxed text-white/80">The platform B2B finance teams use to track receivables, follow up smarter and get paid faster, with AI that works alongside your team and never invents a number.</p>
            <div className="mt-10 flex max-w-[270px] flex-col gap-4">
              <Link href="/signup" className="btn btn-primary">Get started</Link>
              <Link href="/login" className="btn btn-white">Sign in</Link>
            </div>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-[360px] sm:max-w-[640px]"><PillField className="floaty absolute inset-0 h-full w-full" cols={9} rows={9} /></div>
        </div>
        <div className="mt-16"><HomeTabs /></div>
      </section>

      {/* 2 — built on */}
      <section className="bg-indigo py-16 text-center text-white">
        <h2 className="px-5 text-[30px] font-normal md:text-[38px]">Built on infrastructure finance teams already trust</h2>
        <div className="container-x mt-10 flex flex-wrap items-center justify-center gap-x-14 gap-y-6 text-[26px] font-medium tracking-tight text-white/90">
          {["Stripe", "Supabase", "PostgreSQL", "Google Gemini", "Next.js"].map((n) => <span key={n}>{n}</span>)}
        </div>
        <Link href="/security" className="mx-auto mt-10 inline-flex items-center gap-4 rounded-pill bg-navy py-2 pl-6 pr-2 text-[15px]">How we protect your data <span className="rounded-pill bg-white px-5 py-2 text-navy">Explore</span></Link>
      </section>

      {/* 3 — what changes */}
      <section className="bg-indigo-50 py-28">
        <div className="container-x">
          <h2 className="display mx-auto max-w-[760px] text-center text-[34px] md:text-[44px]">What changes when order-to-cash is built around relationships?</h2>
          <div className="mx-auto mt-14 hidden max-w-[900px] items-center md:flex" aria-hidden="true">
            {["01", "02", "03"].map((n, i) => (
              <div key={n} className="flex flex-1 items-center last:flex-none">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-indigo/40 bg-white text-sm text-indigo">{n}</span>
                {i < 2 && <div className="mx-2 h-11 flex-1 rounded-pill bg-gradient-to-r from-indigo to-indigo-100" />}
              </div>
            ))}
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              { tag: "Context", t: "Outreach adapts to each customer and invoice.", d: "Reminders take into account how late an invoice is, how much is owed and the history on the account, so every message fits the moment.", i: "users" },
              { tag: "Coordination", t: "Your whole team stays aligned on accounts.", d: "Notes, reminders and payments live on one customer timeline. Finance, sales and success see the same story.", i: "bell" },
              { tag: "Trust", t: "The payment experience strengthens the relationship.", d: "Clear ledgers, correct matching and no double-chasing paid invoices. Customers notice when billing is easy.", i: "shield" },
            ].map((c) => (
              <div key={c.tag}>
                <div className="flex justify-center"><span className="chip bg-white">{c.tag}</span></div>
                <h3 className="mx-auto mt-5 max-w-[280px] text-center text-[19px] font-medium leading-snug">{c.t}</h3>
                <div className="mt-8 flex min-h-[300px] flex-col justify-end rounded-3xl bg-indigo-100/60 p-8">
                  <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-indigo shadow-card"><Icon n={c.i} className="h-7 w-7" /></span>
                  <p className="text-[16px] leading-relaxed text-navy/70">{c.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 — welcome */}
      <section className="overflow-hidden bg-white pt-16">
        <div className="container-x grid items-end gap-6 md:grid-cols-[auto_1fr]">
          <h2 className="display whitespace-nowrap text-[56px] sm:text-[84px] lg:text-[104px]">Welcome to<sup className="ml-1 align-super text-[0.28em] tracking-normal">(FCM)</sup></h2>
          <p className="display text-[56px] text-indigo sm:text-[84px] lg:text-[104px]">Faster Cash Management</p>
        </div>
        <div className="mt-6 flex items-center justify-center gap-2 text-[17px]">By <Logo size={40} /></div>
        <Burst className="mx-auto mt-2 h-[380px] w-full" rings={2} rays={26} spread={170} />
      </section>

      {/* 5 — in action */}
      <section className="bg-indigo-50 py-28">
        <div className="container-x">
          <h2 className="display text-center text-[36px] md:text-[46px]">What PaidFaster looks like in action.</h2>
          <div className="mt-20 space-y-24">
            {ROWS.map((r, i) => (
              <div key={r.tag} className={`grid items-center gap-12 border-b border-navy/5 pb-24 last:border-0 lg:grid-cols-2 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                <div className="max-w-[560px]">
                  <span className="chip bg-white">{r.tag}</span>
                  <h3 className="mt-6 text-[26px] font-medium leading-snug md:text-[30px]">{r.title}</h3>
                  <ul className="mt-6 list-disc space-y-2 pl-5 text-[16px] text-navy/70 marker:text-indigo">{r.pts.map((p) => <li key={p}>{p}</li>)}</ul>
                  <div className="mt-10 inline-flex items-center gap-4 rounded-xl bg-white px-5 py-4 shadow-card">
                    <span className="text-[40px] leading-none">{r.stat[0]}</span>
                    <span className="text-[13px] leading-tight text-navy/60">{r.stat[1]}</span>
                  </div>
                  <div><Link href={r.cta[1]} className="btn-sm mt-8 bg-indigo px-6 py-3 text-white hover:bg-indigo-600">{r.cta[0]}</Link></div>
                </div>
                <div className="relative flex min-h-[320px] items-center justify-center overflow-hidden rounded-3xl bg-indigo-100/70 p-8">
                  <Halftone className="absolute -right-10 top-0 h-[120%] w-[90%] opacity-90" />
                  <span className="relative flex h-24 w-24 items-center justify-center rounded-3xl bg-white text-indigo shadow-card"><Icon n={["chart", "mail", "card", "link", "users"][i]} className="h-11 w-11" /></span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6 — stack */}
      <section className="dots bg-navy py-28 text-center text-white">
        <h2 className="text-[34px] font-normal md:text-[42px]">Built to work with your existing stack.</h2>
        <div className="container-x mt-14 grid max-w-[980px] gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[["CSV import", "Customers and invoices in minutes", "Available"], ["Stripe checkout", "Plan billing on hosted checkout", "Available"], ["Gemini AI", "Drafts and insights from your data", "Available"], ["ERP & accounting sync", "QuickBooks, Xero, NetSuite", "Roadmap"]].map(([t, d, s]) => (
            <div key={t} className="rounded-2xl border border-white/15 bg-navy-800/80 p-6 text-left">
              <span className={`rounded-pill px-3 py-1 text-xs ${s === "Available" ? "bg-indigo text-white" : "bg-white/10 text-white/70"}`}>{s}</span>
              <p className="mt-6 text-[19px] font-medium">{t}</p><p className="mt-1 text-[14px] text-white/60">{d}</p>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-14 max-w-[440px] text-[17px]">Bring your receivables in today and connect more systems as they ship. Clear status on every integration.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-x-10 gap-y-2 text-[14px] text-white/70"><span>Instant imports</span><span>No-code setup</span><span>Row-level data security</span></div>
        <div className="mx-auto mt-10 inline-flex flex-wrap items-center justify-center gap-3 rounded-pill bg-indigo p-2 pl-6 text-[15px]">Don&apos;t see your tool?
          <Link href="/integrations" className="rounded-pill bg-white px-5 py-2.5 text-navy">Explore all integrations</Link>
          <Link href="/contact" className="rounded-pill bg-white px-5 py-2.5 text-navy">Request one</Link></div>
      </section>

      {/* 7 — CTA band */}
      <section className="relative overflow-hidden bg-indigo-100 py-24">
        <Burst className="pointer-events-none absolute -right-40 -top-10 h-[130%] w-[75%] rotate-[40deg] opacity-80" rays={16} />
        <div className="container-x relative">
          <h2 className="display max-w-[640px] text-[48px] sm:text-[68px] lg:text-[84px]">Better receivables start with <span className="text-indigo">better relationships.</span></h2>
          <p className="mt-8 max-w-[360px] text-[18px] leading-relaxed">Join the finance teams collecting smarter and building stronger customer relationships.</p>
          <Link href="/signup" className="btn btn-primary mt-8 min-w-[250px]">Get started</Link>
        </div>
      </section>

      {/* 8 — FAQ */}
      <section className="bg-navy py-28 text-white">
        <div className="container-x">
          <h2 className="mb-14 text-center text-[34px] font-normal md:text-[42px]">Questions finance teams ask first.</h2>
          <Faq items={FAQ} dark />
        </div>
      </section>

      {/* 9 — free forever */}
      <section className="relative overflow-hidden bg-indigo pb-24 pt-20 text-white">
        <div className="container-x">
          <h2 className="display max-w-[760px] text-[48px] text-indigo-100 sm:text-[68px] lg:text-[84px]">Full AR visibility, <span className="text-white">free forever.</span></h2>
          <p className="mt-8 max-w-[320px] text-[18px] leading-relaxed text-white/90">Get live AR analytics on your own data, with the Free plan, no credit card needed.</p>
          <div className="mt-8 flex max-w-[270px] flex-col gap-4"><Link href="/signup" className="btn btn-white">Get started</Link><Link href="/login" className="btn btn-dark">Sign in</Link></div>
        </div>
        <div className="dots-white mt-16 h-[190px] opacity-90" />
      </section>
    </SiteShell>
  );
}
