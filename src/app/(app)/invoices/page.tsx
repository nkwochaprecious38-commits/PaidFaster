import Link from "next/link";
import { getCtx } from "@/lib/ctx";
import { createInvoice, importCsv, setInvoiceStatus, deleteInvoice } from "@/lib/app-actions";
import { ActionForm } from "@/components/ActionForm";
import { Field } from "@/components/AuthForm";
import { PageHead, Card, Table, Badge, Empty } from "@/components/ui";
import { fmt, outstanding, daysOverdue, type Inv } from "@/lib/ar";

export const metadata = { title: "Invoices" };
const FILTERS = [["all", "All"], ["open", "Open"], ["overdue", "Overdue"], ["paid", "Paid"], ["void", "Void"]];
export default async function Invoices({ searchParams }: { searchParams: Promise<{ f?: string }> }) {
  const f = (await searchParams).f ?? "all"; const { sb, plan } = await getCtx();
  const [{ data: invs }, { data: cs }] = await Promise.all([sb.from("pf_invoices").select("*, customers:pf_customers(name)").order("due_date", { ascending: false }), sb.from("pf_customers").select("id,name").order("name")]);
  const rows = (invs ?? []).filter((i) => f === "all" || (f === "overdue" ? outstanding(i as Inv) > 0 && daysOverdue(i as Inv) > 0 : f === "open" ? i.status === "open" : i.status === f));
  const today = new Date().toISOString().slice(0, 10), in30 = new Date(Date.now() + 30 * 864e5).toISOString().slice(0, 10);
  return (
    <>
      <PageHead title="Invoices" sub={`${plan.name} plan: ${plan.maxInvoices ? `up to ${plan.maxInvoices.toLocaleString()} active invoices` : "unlimited invoices"}.`} />
      <div className="mb-4 flex flex-wrap gap-2">{FILTERS.map(([k, l]) => <Link key={k} href={k === "all" ? "/invoices" : `/invoices?f=${k}`} className={`rounded-pill px-4 py-1.5 text-[14px] ${f === k ? "bg-indigo text-white" : "bg-white text-navy/70 hover:bg-indigo-100"}`}>{l}</Link>)}</div>
      <div className="grid gap-6 2xl:grid-cols-[1fr_380px]">
        <Card>{rows.length ? <Table head={["Invoice", "Customer", "Due", "Amount", "Balance", "Status", ""]}>{rows.map((i) => { const d = daysOverdue(i as Inv); return (
          <tr key={i.id}><td className="font-medium">{i.number}</td><td><Link href={`/customers/${i.customer_id}`} className="hover:text-indigo">{(i.customers as unknown as { name: string })?.name}</Link></td><td>{i.due_date}</td><td>{fmt(Number(i.amount_cents))}</td><td>{fmt(outstanding(i as Inv))}</td>
            <td>{i.status === "paid" ? <Badge tone="green">Paid</Badge> : i.status === "void" ? <Badge>Void</Badge> : d > 0 ? <Badge tone="red">{d}d overdue</Badge> : <Badge tone="indigo">Open</Badge>}</td>
            <td className="whitespace-nowrap text-right text-[13px]">
              {i.status === "open" && <form action={setInvoiceStatus.bind(null, i.id, "paid")} className="inline"><button className="mr-3 text-indigo hover:underline">Mark paid</button></form>}
              {i.status === "open" && <form action={setInvoiceStatus.bind(null, i.id, "void")} className="inline"><button className="mr-3 text-navy/55 hover:underline">Void</button></form>}
              {i.status !== "open" && <form action={setInvoiceStatus.bind(null, i.id, "open")} className="inline"><button className="mr-3 text-navy/55 hover:underline">Reopen</button></form>}
              <form action={deleteInvoice.bind(null, i.id)} className="inline"><button className="text-red-600 hover:underline">Delete</button></form></td></tr>); })}</Table>
          : <Empty title={f === "all" ? "No invoices yet" : "No invoices match this filter"} body="Create one with the form, or import many from a CSV file." />}</Card>
        <div className="space-y-6">
          <Card title="New invoice">{cs?.length ? <ActionForm action={createInvoice} submit="Create invoice" className="space-y-4">
            <div><label htmlFor="customer_id" className="label">Customer</label><select id="customer_id" name="customer_id" className="field" required defaultValue="">{<option value="" disabled>Choose…</option>}{cs.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
            <Field name="number" label="Invoice number" required /><Field name="amount" label="Amount (USD)" inputMode="decimal" placeholder="1250.00" required />
            <div className="grid grid-cols-2 gap-3"><Field name="issue_date" label="Issued" type="date" defaultValue={today} required /><Field name="due_date" label="Due" type="date" defaultValue={in30} required /></div>
          </ActionForm> : <p className="text-[15px] text-navy/65">Add a <Link href="/customers" className="text-indigo underline">customer</Link> first, or import a CSV below.</p>}</Card>
          <Card title="Import from CSV"><ActionForm action={importCsv} submit="Import" className="space-y-3">
            <input type="file" name="file" accept=".csv,text/csv" required className="block w-full text-[14px] file:mr-3 file:rounded-pill file:border-0 file:bg-indigo-100 file:px-4 file:py-2 file:text-indigo" />
            <p className="text-[13px] text-navy/55">Columns: customer_name, invoice_number, amount, due_date (YYYY-MM-DD); optional customer_email, issue_date. <a href="/sample-invoices.csv" download className="text-indigo underline">Download a sample</a>.</p>
          </ActionForm></Card>
        </div>
      </div>
    </>
  );
}
