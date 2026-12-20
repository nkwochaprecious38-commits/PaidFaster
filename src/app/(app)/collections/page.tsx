import Link from "next/link";
import { getCtx } from "@/lib/ctx";
import { PageHead, Card, Table, Badge, Empty } from "@/components/ui";
import { fmt, outstanding, daysOverdue, type Inv } from "@/lib/ar";

export const metadata = { title: "Collections" };
export default async function Collections() {
  const { sb } = await getCtx();
  const { data } = await sb.from("pf_invoices").select("*, customers:pf_customers(name,email)").eq("status", "open");
  const rows = (data ?? []).filter((i) => outstanding(i as Inv) > 0 && daysOverdue(i as Inv) > 0).sort((a, b) => daysOverdue(b as Inv) - daysOverdue(a as Inv) || Number(b.amount_cents) - Number(a.amount_cents));
  const { data: last } = await sb.from("pf_activities").select("invoice_id,created_at").eq("type", "reminder").order("created_at", { ascending: false });
  const lastBy = new Map<string, string>(); (last ?? []).forEach((a) => a.invoice_id && !lastBy.has(a.invoice_id) && lastBy.set(a.invoice_id, a.created_at));
  return (
    <>
      <PageHead title="Collections" sub="Overdue invoices ranked by age and size. Open one to draft an AI reminder, review it, then send." />
      <Card>{rows.length ? <Table head={["Customer", "Invoice", "Balance", "Overdue", "Last reminder", ""]}>{rows.map((i) => { const d = daysOverdue(i as Inv); return (
        <tr key={i.id}><td className="font-medium">{(i.customers as unknown as { name: string })?.name}</td><td>{i.number}</td><td>{fmt(outstanding(i as Inv))}</td><td><Badge tone={d > 60 ? "red" : d > 30 ? "amber" : "gray"}>{d} days</Badge></td><td className="text-navy/60">{lastBy.get(i.id) ? new Date(lastBy.get(i.id)!).toLocaleDateString() : "None yet"}</td><td className="text-right"><Link href={`/collections/${i.id}`} className="btn-sm bg-indigo px-4 py-2 text-[14px] text-white hover:bg-indigo-600">Open</Link></td></tr>); })}</Table>
        : <Empty title="Nothing overdue" body="When an invoice passes its due date it will appear here, ready for a follow-up." />}</Card>
    </>
  );
}
