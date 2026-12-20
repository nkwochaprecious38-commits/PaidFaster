import Link from "next/link";
import { notFound } from "next/navigation";
import { getCtx } from "@/lib/ctx";
import { updateCustomer, deleteCustomer, addNote } from "@/lib/app-actions";
import { ActionForm } from "@/components/ActionForm";
import { Field } from "@/components/AuthForm";
import { PageHead, Card, Table, Badge, Stat } from "@/components/ui";
import { fmt, outstanding, daysOverdue, type Inv } from "@/lib/ar";

export default async function CustomerPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params; const { sb } = await getCtx();
  const { data: c } = await sb.from("pf_customers").select("*").eq("id", id).maybeSingle(); if (!c) notFound();
  const [{ data: invs }, { data: pays }, { data: acts }] = await Promise.all([
    sb.from("pf_invoices").select("*").eq("customer_id", id).order("due_date", { ascending: false }),
    sb.from("pf_payments").select("*").eq("customer_id", id).order("received_at", { ascending: false }),
    sb.from("pf_activities").select("*").eq("customer_id", id).order("created_at", { ascending: false }).limit(30),
  ]);
  const I = (invs ?? []) as Inv[]; const owed = I.reduce((s, i) => s + outstanding(i), 0);
  return (
    <>
      <PageHead title={c.name} sub={[c.contact_name, c.email, c.phone].filter(Boolean).join(" · ") || "Customer"} action={<Link href="/customers" className="text-[14px] text-indigo hover:underline">← All customers</Link>} />
      <div className="grid gap-4 sm:grid-cols-3"><Stat label="Outstanding" value={fmt(owed)} /><Stat label="Open invoices" value={String(I.filter((i) => outstanding(i) > 0).length)} /><Stat label="Payment terms" value={`Net ${c.payment_terms}`} /></div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          <Card title="Invoices">{I.length ? <Table head={["Invoice", "Due", "Amount", "Balance", "Status"]}>{I.map((i) => { const d = daysOverdue(i); return <tr key={i.id}><td className="font-medium">{i.number}</td><td>{i.due_date}</td><td>{fmt(Number(i.amount_cents))}</td><td>{fmt(outstanding(i))}</td><td>{i.status === "paid" ? <Badge tone="green">Paid</Badge> : i.status === "void" ? <Badge>Void</Badge> : d > 0 ? <Badge tone="red">{d}d overdue</Badge> : <Badge tone="indigo">Open</Badge>}</td></tr>; })}</Table> : <p className="text-[15px] text-navy/60">No invoices yet.</p>}</Card>
          <Card title="Payments">{pays?.length ? <Table head={["Date", "Reference", "Amount", "Applied"]}>{pays.map((p) => <tr key={p.id}><td>{p.received_at}</td><td>{p.reference ?? "—"}</td><td>{fmt(Number(p.amount_cents))}</td><td>{fmt(Number(p.applied_cents))}</td></tr>)}</Table> : <p className="text-[15px] text-navy/60">No payments yet.</p>}</Card>
          <Card title="Timeline">
            <ActionForm action={addNote.bind(null, id)} submit="Add note" className="mb-6 space-y-3"><textarea name="body" rows={2} placeholder="Add a note about this account…" className="field" /></ActionForm>
            <ul className="space-y-4">{acts?.length ? acts.map((a) => <li key={a.id} className="border-l-2 border-indigo-100 pl-4"><p className="text-[12.5px] text-navy/45">{new Date(a.created_at).toLocaleString()} · {a.type}</p><p className="text-[15px] font-medium">{a.subject}</p>{a.body && <p className="mt-1 whitespace-pre-wrap text-[14.5px] text-navy/70">{a.body}</p>}</li>) : <li className="text-[15px] text-navy/60">Nothing yet.</li>}</ul>
          </Card>
        </div>
        <div className="space-y-6">
          <Card title="Edit customer"><ActionForm action={updateCustomer.bind(null, id)} submit="Save changes" reset={false} className="space-y-4">
            <Field name="name" label="Company name" defaultValue={c.name} required /><Field name="contact_name" label="Contact person" defaultValue={c.contact_name ?? ""} /><Field name="email" label="Email" type="email" defaultValue={c.email ?? ""} /><Field name="phone" label="Phone" defaultValue={c.phone ?? ""} /><Field name="payment_terms" label="Payment terms (days)" type="number" defaultValue={c.payment_terms} />
            <div><label className="label" htmlFor="notes">Notes</label><textarea id="notes" name="notes" rows={3} defaultValue={c.notes ?? ""} className="field" /></div>
          </ActionForm></Card>
          <form action={deleteCustomer.bind(null, id)}><button className="text-[14px] text-red-600 hover:underline">Delete customer and all their invoices</button></form>
        </div>
      </div>
    </>
  );
}
