import Link from "next/link";
import { getCtx } from "@/lib/ctx";
import { createCustomer } from "@/lib/app-actions";
import { ActionForm } from "@/components/ActionForm";
import { Field } from "@/components/AuthForm";
import { PageHead, Card, Table, Empty } from "@/components/ui";
import { fmt, outstanding, type Inv } from "@/lib/ar";

export const metadata = { title: "Customers" };
export default async function Customers() {
  const { sb } = await getCtx();
  const [{ data: cs }, { data: invs }] = await Promise.all([sb.from("pf_customers").select("*").order("name"), sb.from("pf_invoices").select("*")]);
  const owed = new Map<string, number>(); (invs as Inv[] ?? []).forEach((i) => owed.set(i.customer_id, (owed.get(i.customer_id) ?? 0) + outstanding(i)));
  return (
    <>
      <PageHead title="Customers" sub="The accounts you invoice and collect from." />
      <div className="grid gap-6 xl:grid-cols-[1fr_380px]">
        <Card>{cs?.length ? <Table head={["Name", "Contact", "Terms", "Outstanding"]}>{cs.map((c) => <tr key={c.id}><td><Link href={`/customers/${c.id}`} className="font-medium hover:text-indigo">{c.name}</Link></td><td className="text-navy/65">{c.email ?? c.contact_name ?? "—"}</td><td>Net {c.payment_terms}</td><td>{fmt(owed.get(c.id) ?? 0)}</td></tr>)}</Table> : <Empty title="No customers yet" body="Add your first customer using the form, or import invoices from a CSV and customers are created for you." />}</Card>
        <Card title="Add customer"><ActionForm action={createCustomer} submit="Add customer" className="space-y-4">
          <Field name="name" label="Company name" required /><Field name="contact_name" label="Contact person" /><Field name="email" label="Email" type="email" /><Field name="phone" label="Phone" /><Field name="payment_terms" label="Payment terms (days)" type="number" defaultValue={30} min={0} max={365} />
        </ActionForm></Card>
      </div>
    </>
  );
}
