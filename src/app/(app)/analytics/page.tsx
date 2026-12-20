import { getCtx } from "@/lib/ctx";
import { aging, metrics, topDebtors, fmt, toDay, DAY, today, type Inv } from "@/lib/ar";
import { PageHead, Card, Stat, Bar, Table, Empty } from "@/components/ui";

export const metadata = { title: "Analytics" };
export default async function Analytics() {
  const { sb } = await getCtx();
  const [{ data: invs }, { data: cs }] = await Promise.all([sb.from("pf_invoices").select("*"), sb.from("pf_customers").select("id,name")]);
  const I = (invs ?? []) as Inv[]; if (!I.length) return (<><PageHead title="Analytics" /><Empty title="No data yet" body="Add or import invoices to see aging, DSO and trends." href="/invoices" cta="Add invoices" /></>);
  const names = Object.fromEntries((cs ?? []).map((c) => [c.id, c.name])), m = metrics(I), ag = aging(I), total = ag.reduce((s, b) => s + b.cents, 0) || 1, max = Math.max(...ag.map((b) => b.cents), 1);
  // last 6 months: invoiced vs collected (by issue month)
  const now = new Date(); const months = Array.from({ length: 6 }, (_, k) => { const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - (5 - k), 1)); return { key: d.toISOString().slice(0, 7), label: d.toLocaleString("en", { month: "short", timeZone: "UTC" }), inv: 0, paid: 0 }; });
  I.filter((i) => i.status !== "void").forEach((i) => { const mo = months.find((x) => x.key === i.issue_date.slice(0, 7)); if (mo) { mo.inv += Number(i.amount_cents); mo.paid += Number(i.paid_cents); } });
  const mm = Math.max(...months.map((x) => x.inv), 1);
  return (
    <>
      <PageHead title="Analytics" sub="Every figure is computed from your invoices and payments, never estimated by AI." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><Stat label="Outstanding" value={fmt(m.totalOutstanding)} /><Stat label="Overdue share" value={`${Math.round((m.overdueCents / (m.totalOutstanding || 1)) * 100)}%`} tone={m.overdueCents ? "bad" : "good"} /><Stat label="DSO (90 days)" value={m.dso === null ? "n/a" : `${m.dso} days`} /><Stat label="Avg days overdue" value={`${m.avgDaysOverdue} days`} /></div>
      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Card title="Aging balance"><div className="space-y-4">{ag.map((b, i) => <div key={b.key}><div className="mb-1.5 flex justify-between text-[14px]"><span>{b.label} <span className="text-navy/45">· {b.count} inv</span></span><span>{fmt(b.cents)} <span className="text-navy/45">({Math.round((b.cents / total) * 100)}%)</span></span></div><Bar pct={(b.cents / max) * 100} tone={i >= 3 ? "red" : i === 2 ? "amber" : "indigo"} /></div>)}</div></Card>
        <Card title="Invoiced vs collected (by issue month)">
          <div className="flex h-[220px] items-end gap-3">{months.map((x) => <div key={x.key} className="flex h-full flex-1 flex-col items-center justify-end gap-2"><div className="flex h-full w-full items-end justify-center gap-1"><div className="w-full max-w-[22px] rounded-t-md bg-indigo-100" style={{ height: `${(x.inv / mm) * 100}%` }} title={`Invoiced ${fmt(x.inv)}`} /><div className="w-full max-w-[22px] rounded-t-md bg-indigo" style={{ height: `${(x.paid / mm) * 100}%` }} title={`Collected ${fmt(x.paid)}`} /></div><span className="text-[12px] text-navy/55">{x.label}</span></div>)}</div>
          <p className="mt-4 flex gap-5 text-[13px] text-navy/60"><span><i className="mr-1.5 inline-block h-2.5 w-2.5 rounded-sm bg-indigo-100" />Invoiced</span><span><i className="mr-1.5 inline-block h-2.5 w-2.5 rounded-sm bg-indigo" />Collected</span></p>
        </Card>
      </div>
      <Card title="Top debtors" className="mt-6"><Table head={["Customer", "Outstanding", "Oldest overdue"]}>{topDebtors(I, names, 10).map((d) => <tr key={d.id}><td>{d.name}</td><td>{fmt(d.cents)}</td><td>{d.maxDays ? `${d.maxDays} days` : "Not due"}</td></tr>)}</Table></Card>
    </>
  );
}
