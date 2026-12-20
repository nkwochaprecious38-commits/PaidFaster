import Link from "next/link";
import { getCtx, aiUsedThisMonth } from "@/lib/ctx";
import { aging, metrics, topDebtors, fmt, daysOverdue, outstanding, type Inv } from "@/lib/ar";
import { PageHead, Card, Stat, Empty, Bar, Table } from "@/components/ui";

export const metadata = { title: "Dashboard" };
export default async function Dashboard() {
  const { sb, profile, plan } = await getCtx();
  const [{ data: invs }, { data: cs }, { data: pays }, used] = await Promise.all([
    sb.from("pf_invoices").select("*"), sb.from("pf_customers").select("id,name"),
    sb.from("pf_payments").select("id,amount_cents,received_at,reference,customers:pf_customers(name)").order("received_at", { ascending: false }).limit(5), aiUsedThisMonth(),
  ]);
  const I = (invs ?? []) as Inv[]; const names = Object.fromEntries((cs ?? []).map((c) => [c.id, c.name]));
  const m = metrics(I), ag = aging(I), td = topDebtors(I, names), max = Math.max(...ag.map((b) => b.cents), 1);
  const first = profile?.full_name?.split(" ")[0];
  const nothing = !I.length;
  return (
    <>
      <PageHead title={`Hello${first ? `, ${first}` : ""}`} sub="Here is where your receivables stand today." action={<Link href="/invoices" className="btn-sm bg-indigo px-5 py-3 text-white hover:bg-indigo-600">Add invoices</Link>} />
      {nothing ? (
        <Empty title="Let's get your receivables in" body="Add a customer and an invoice, or import a CSV, and your analytics will light up instantly." href="/invoices" cta="Add or import invoices" />
      ) : (<>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Stat label="Outstanding" value={fmt(m.totalOutstanding)} hint={`${m.openCount} open invoices`} />
          <Stat label="Overdue" value={fmt(m.overdueCents)} hint={`${m.overdueCount} invoices past due`} tone={m.overdueCount ? "bad" : "good"} />
          <Stat label="DSO (90 days)" value={m.dso === null ? "n/a" : `${m.dso} days`} hint="Outstanding ÷ invoiced × 90" />
          <Stat label="Collection rate (90 days)" value={m.collectionRate === null ? "n/a" : `${m.collectionRate}%`} hint="Collected ÷ invoiced" />
        </div>
        <div className="mt-6 grid gap-6 xl:grid-cols-2">
          <Card title="Aging balance" right={<Link href="/analytics" className="text-[13px] text-indigo hover:underline">Details</Link>}>
            <div className="space-y-4">{ag.map((b, i) => (<div key={b.key}><div className="mb-1.5 flex justify-between text-[14px]"><span>{b.label}</span><span className="text-navy/70">{fmt(b.cents)}</span></div><Bar pct={(b.cents / max) * 100} tone={i >= 3 ? "red" : i === 2 ? "amber" : "indigo"} /></div>))}</div>
          </Card>
          <Card title="Main debtors" right={<Link href="/collections" className="text-[13px] text-indigo hover:underline">Collections</Link>}>
            {td.length ? <Table head={["Customer", "Owed", "Oldest"]}>{td.map((d) => <tr key={d.id}><td><Link href={`/customers/${d.id}`} className="hover:text-indigo">{d.name}</Link></td><td>{fmt(d.cents)}</td><td className={d.maxDays > 30 ? "text-red-600" : ""}>{d.maxDays ? `${d.maxDays}d overdue` : "Not due"}</td></tr>)}</Table> : <p className="text-[15px] text-navy/60">Nothing outstanding. 🎉</p>}
          </Card>
        </div>
      </>)}
      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Card title="Recent payments" right={<Link href="/payments" className="text-[13px] text-indigo hover:underline">All payments</Link>}>
          {pays?.length ? <Table head={["Date", "Customer", "Amount"]}>{pays.map((p) => <tr key={p.id}><td>{p.received_at}</td><td>{(p.customers as unknown as { name: string } | null)?.name ?? p.reference ?? "—"}</td><td>{fmt(Number(p.amount_cents))}</td></tr>)}</Table> : <p className="text-[15px] text-navy/60">No payments recorded yet.</p>}
        </Card>
        <Card title="Plan & usage" right={<Link href="/billing" className="text-[13px] text-indigo hover:underline">Manage</Link>}>
          <p className="text-[15px]">{plan.name} plan</p>
          <div className="mt-4"><div className="mb-1.5 flex justify-between text-[14px]"><span>AI actions this month</span><span>{used} / {plan.aiCredits}</span></div><Bar pct={(used / plan.aiCredits) * 100} /></div>
          <div className="mt-4"><div className="mb-1.5 flex justify-between text-[14px]"><span>Active invoices</span><span>{I.filter((i) => i.status !== "void").length} / {plan.maxInvoices ?? "∞"}</span></div><Bar pct={plan.maxInvoices ? (I.filter((i) => i.status !== "void").length / plan.maxInvoices) * 100 : 0} /></div>
        </Card>
      </div>
    </>
  );
}
