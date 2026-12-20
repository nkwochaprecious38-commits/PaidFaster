import Link from "next/link";
import { notFound } from "next/navigation";
import { getCtx, aiUsedThisMonth } from "@/lib/ctx";
import { draftReminder } from "@/lib/app-actions";
import { aiConfigured } from "@/lib/gemini";
import { ActionForm } from "@/components/ActionForm";
import { PageHead, Card, Badge } from "@/components/ui";
import { fmt, outstanding, daysOverdue, type Inv } from "@/lib/ar";

export default async function Reminder({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params; const { sb, plan } = await getCtx();
  const { data: inv } = await sb.from("pf_invoices").select("*, customers:pf_customers(name,email,contact_name)").eq("id", id).maybeSingle(); if (!inv) notFound();
  const { data: drafts } = await sb.from("pf_activities").select("*").eq("invoice_id", id).eq("type", "reminder").order("created_at", { ascending: false });
  const used = await aiUsedThisMonth(); const c = inv.customers as unknown as { name: string; email: string | null; contact_name: string | null };
  const d = daysOverdue(inv as Inv), owed = outstanding(inv as Inv);
  return (
    <>
      <PageHead title={`${c.name} · ${inv.number}`} sub={`${fmt(owed)} outstanding, ${d} days overdue`} action={<Link href="/collections" className="text-[14px] text-indigo hover:underline">← Collections</Link>} />
      <div className="grid gap-6 xl:grid-cols-[360px_1fr]">
        <Card title="AI reminder draft">
          <p className="mb-4 text-[14.5px] text-navy/65">Gemini drafts a message in a tone matched to {d} days overdue, using only this invoice&apos;s facts. {used} / {plan.aiCredits} AI actions used this month.</p>
          {!aiConfigured() && <p className="mb-4 rounded-xl bg-amber-50 px-4 py-3 text-[14px] text-amber-900">AI is not configured on this server yet (GEMINI_API_KEY missing).</p>}
          {owed > 0 ? <ActionForm action={draftReminder.bind(null, id)} submit={drafts?.length ? "Draft another" : "Draft reminder"} reset={false} /> : <Badge tone="green">Paid, nothing to chase</Badge>}
        </Card>
        <div className="space-y-5">
          {drafts?.length ? drafts.map((r) => (
            <Card key={r.id}><p className="text-[12.5px] text-navy/45">{new Date(r.created_at).toLocaleString()}</p><p className="mt-1 text-[17px] font-medium">{r.subject}</p><pre className="mt-3 whitespace-pre-wrap font-sans text-[15px] leading-relaxed text-navy/80">{r.body}</pre>
              <div className="mt-5 flex flex-wrap gap-3">{c.email ? <a className="btn-sm bg-indigo px-5 py-2.5 text-white hover:bg-indigo-600" href={`mailto:${c.email}?subject=${encodeURIComponent(r.subject ?? "")}&body=${encodeURIComponent(r.body ?? "")}`}>Open in email app</a> : <span className="text-[13.5px] text-navy/55">Add an email to this customer to send directly.</span>}</div></Card>
          )) : <Card><p className="text-[15px] text-navy/60">No drafts yet. Generate one to get started. Every draft is saved to the customer&apos;s timeline.</p></Card>}
        </div>
      </div>
    </>
  );
}
