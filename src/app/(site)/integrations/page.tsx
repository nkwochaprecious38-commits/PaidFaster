import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { Icon } from "@/components/Icon";
export const metadata = { title: "Integrations", description: "What PaidFaster connects to today, and what is on the roadmap." };
const GROUPS: { name: string; items: { t: string; d: string; s: "Available" | "Roadmap"; icon: string }[] }[] = [
  { name: "Data in", items: [
    { t: "CSV import", d: "Bulk-load customers and invoices from any spreadsheet or accounting export.", s: "Available", icon: "upload" },
    { t: "QuickBooks", d: "Two-way sync of customers, invoices and payments.", s: "Roadmap", icon: "link" },
    { t: "Xero", d: "Automatic invoice and payment sync.", s: "Roadmap", icon: "link" },
    { t: "NetSuite", d: "Enterprise ERP sync.", s: "Roadmap", icon: "link" },
  ] },
  { name: "Payments", items: [
    { t: "Stripe Checkout", d: "Hosted, PCI-compliant checkout for your PaidFaster plan, with signed webhook confirmation.", s: "Available", icon: "card" },
  ] },
  { name: "AI", items: [
    { t: "Google Gemini", d: "Reminder drafting and the Insights Agent, using structured, validated outputs.", s: "Available", icon: "spark" },
  ] },
  { name: "Communication", items: [
    { t: "Email (mailto)", d: "Open any drafted reminder in your own mail client in one click.", s: "Available", icon: "mail" },
    { t: "Gmail / Outlook sending", d: "Send reminders directly from your mailbox.", s: "Roadmap", icon: "mail" },
    { t: "Slack", d: "Alerts for overdue accounts and incoming payments.", s: "Roadmap", icon: "bell" },
  ] },
];
export default function Page() {
  return (
    <SiteShell>
      <section className="py-20 text-center md:py-28"><div className="container-x"><span className="chip bg-white">Integrations</span>
        <h1 className="display mx-auto mt-8 max-w-[800px] text-[44px] sm:text-[64px]">Built to work with <span className="text-indigo">your existing stack.</span></h1>
        <p className="mx-auto mt-6 max-w-[560px] text-[18px] text-navy/70">An honest view: what works today and what is coming next.</p></div></section>
      <section className="bg-indigo-50 py-20"><div className="container-x space-y-14">
        {GROUPS.map((g) => (<div key={g.name}><h2 className="mb-6 text-[22px] font-medium">{g.name}</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{g.items.map((i) => (
            <div key={i.t} className="card p-6"><div className="flex items-center justify-between"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo"><Icon n={i.icon} /></span>
              <span className={`rounded-pill px-3 py-1 text-xs ${i.s === "Available" ? "bg-indigo text-white" : "bg-navy/8 text-navy/60"}`} style={i.s === "Roadmap" ? { background: "rgba(17,27,42,.07)" } : {}}>{i.s}</span></div>
              <h3 className="mt-5 text-[18px] font-medium">{i.t}</h3><p className="mt-1.5 text-[15px] leading-relaxed text-navy/65">{i.d}</p></div>))}</div></div>))}
      </div></section>
      <section className="bg-navy py-20 text-center text-white"><h2 className="text-[34px] font-normal">Missing a tool you rely on?</h2><Link href="/contact" className="btn btn-primary mx-auto mt-8 w-fit">Request an integration</Link></section>
    </SiteShell>
  );
}
