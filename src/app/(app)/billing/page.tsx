import { getCtx, aiUsedThisMonth } from "@/lib/ctx";
import { PLANS, PAID_PLANS, type PlanId } from "@/lib/plans";
import { PageHead, Card, Bar, Badge } from "@/components/ui";
import { Icon } from "@/components/Icon";

export const metadata = { title: "Billing" };
export default async function Billing({ searchParams }: { searchParams: Promise<{ plan?: string; paid?: string }> }) {
  const sp = await searchParams; const { sb, user, plan } = await getCtx();
  const [{ count }, used] = await Promise.all([sb.from("pf_invoices").select("id", { count: "exact", head: true }).neq("status", "void"), aiUsedThisMonth()]);
  const checkout = (id: PlanId) => { const l = PLANS[id].link; if (!l) return null; const u = new URL(l); u.searchParams.set("client_reference_id", user.id); if (user.email) u.searchParams.set("prefilled_email", user.email); return u.toString(); };
  return (
    <>
      <PageHead title="Billing & plan" sub="Your subscription, limits and usage." />
      {sp.paid && <p role="status" className="mb-6 rounded-xl bg-indigo-100 px-4 py-3 text-[14.5px] text-navy">Thanks! We activate your plan as soon as Stripe confirms the payment. This usually takes a few seconds; refresh if it has not updated.</p>}
      <div className="grid gap-6 xl:grid-cols-[360px_1fr]">
        <Card title="Current plan">
          <p className="text-[34px] leading-none">{plan.name}</p><p className="mt-2 text-[15px] text-navy/60">{plan.price ? `$${plan.price} / month` : "Free"}</p>
          <div className="mt-6 space-y-4">
            <div><div className="mb-1.5 flex justify-between text-[14px]"><span>AI actions this month</span><span>{used} / {plan.aiCredits}</span></div><Bar pct={(used / plan.aiCredits) * 100} /></div>
            <div><div className="mb-1.5 flex justify-between text-[14px]"><span>Active invoices</span><span>{count ?? 0} / {plan.maxInvoices?.toLocaleString() ?? "Unlimited"}</span></div><Bar pct={plan.maxInvoices ? ((count ?? 0) / plan.maxInvoices) * 100 : 0} /></div>
          </div>
          <p className="mt-6 text-[13px] leading-relaxed text-navy/50">Plan changes are applied only after Stripe confirms payment to our server, not from the page you return to. To cancel, contact us.</p>
        </Card>
        <div className="grid gap-4 md:grid-cols-3">
          {PAID_PLANS.map((id) => { const p = PLANS[id], here = plan.id === id, url = checkout(id); return (
            <div key={id} className={`card flex flex-col p-6 ${sp.plan === id ? "ring-2 ring-indigo" : ""}`}>
              <div className="flex items-center justify-between"><h2 className="text-[19px] font-medium">{p.name}</h2>{here && <Badge tone="green">Current</Badge>}</div>
              <p className="mt-3"><span className="text-[36px] leading-none">${p.price}</span><span className="ml-1 text-[14px] text-navy/55">/ month</span></p>
              <ul className="mt-5 flex-1 space-y-2.5">{p.features.map((f) => <li key={f} className="flex gap-2.5 text-[14px] leading-snug"><Icon n="check" className="mt-0.5 h-4 w-4 shrink-0 text-indigo" />{f}</li>)}</ul>
              {here ? <span className="mt-6 rounded-pill bg-indigo-50 py-3 text-center text-[14px] text-navy/60">Your plan</span> : url ? <a href={url} className="btn-sm mt-6 bg-indigo py-3 text-white hover:bg-indigo-600">{plan.price && p.price! > plan.price ? "Upgrade" : "Choose"} {p.name}</a> : <span className="mt-6 text-center text-[13px] text-navy/50">Checkout link not configured.</span>}
            </div>); })}
        </div>
      </div>
    </>
  );
}
