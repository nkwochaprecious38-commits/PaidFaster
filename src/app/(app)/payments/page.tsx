import { getCtx } from "@/lib/ctx";
import { recordPayment, applyManually } from "@/lib/app-actions";
import { ActionForm } from "@/components/ActionForm";
import { Field } from "@/components/AuthForm";
import { PageHead, Card, Table, Badge, Empty } from "@/components/ui";
import { fmt, outstanding, type Inv } from "@/lib/ar";

export const metadata = { title: "Payments" };
export default async function Payments() {
  const { sb } = await getCtx();
  const [{ data: pays }, { data: cs }, { data: invs }] = await Promise.all([
    sb.from("pf_payments").select("*, customers:pf_customers(name)").order("received_at", { ascending: false }).limit(100),
    sb.from("pf_customers").select("id,name").order("name"), sb.from("pf_invoices").select("*, customers:pf_customers(name)").eq("status", "open").order("due_date"),
  ]);
  const open = (invs ?? []).filter((i) => outstanding(i as Inv) > 0);
  const today = new Date().toISOString().slice(0, 10);
  return (
    <>
      <PageHead title="Payments & cash application" sub="Record incoming cash. PaidFaster applies it to invoices when the evidence is strong, and never guesses." />
      <div className="grid gap-6 2xl:grid-cols-[1fr_400px]">
        <Card title="Payment history">{pays?.length ? <Table head={["Date", "Customer", "Reference", "Amount", "Status"]}>{pays.map((p) => { const left = Number(p.amount_cents) - Number(p.applied_cents); return (
          <tr key={p.id} className="align-top"><td>{p.received_at}</td><td>{(p.customers as unknown as { name: string } | null)?.name ?? "—"}</td><td className="max-w-[160px] truncate text-navy/65">{p.reference ?? "—"}</td><td>{fmt(Number(p.amount_cents))}</td>
            <td>{left <= 0 ? <Badge tone="green">Applied</Badge> : <div className="min-w-[200px]"><Badge tone="amber">{fmt(left)} unapplied</Badge>
              {open.length > 0 && <ActionForm action={applyManually.bind(null, p.id)} submit="Apply" small className="mt-2 flex items-start gap-2"><select name="invoice_id" aria-label="Invoice" className="field !w-auto max-w-[180px] !py-1.5 text-[13px]" defaultValue="">{<option value="" disabled>Invoice…</option>}{open.map((i) => <option key={i.id} value={i.id}>{i.number} · {fmt(outstanding(i as Inv))}</option>)}</select></ActionForm>}</div>}</td></tr>); })}</Table>
          : <Empty title="No payments recorded" body="Record a payment with the form. If its reference contains an invoice number, it is applied automatically." />}</Card>
        <Card title="Record a payment"><ActionForm action={recordPayment} submit="Record payment" className="space-y-4">
          <Field name="amount" label="Amount (USD)" inputMode="decimal" placeholder="1250.00" required />
          <Field name="received_at" label="Date received" type="date" defaultValue={today} required />
          <Field name="reference" label="Reference / remittance note" placeholder="e.g. Payment for INV-1001" />
          <div><label htmlFor="method" className="label">Method</label><select id="method" name="method" className="field"><option value="bank_transfer">Bank transfer</option><option value="card">Card</option><option value="cheque">Cheque</option><option value="cash">Cash</option><option value="other">Other</option></select></div>
          <div><label htmlFor="customer_id" className="label">Customer (optional)</label><select id="customer_id" name="customer_id" className="field" defaultValue=""><option value="">Detect automatically</option>{cs?.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
        </ActionForm></Card>
      </div>
    </>
  );
}
