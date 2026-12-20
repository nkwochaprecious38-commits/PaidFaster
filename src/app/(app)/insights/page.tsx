import { getCtx, aiUsedThisMonth } from "@/lib/ctx";
import { aiConfigured } from "@/lib/gemini";
import { InsightsForm } from "@/components/InsightsForm";
import { PageHead, Card } from "@/components/ui";

export const metadata = { title: "Insights" };
export default async function Insights() {
  const { sb, plan } = await getCtx();
  const [{ data: hist }, used] = await Promise.all([sb.from("pf_activities").select("*").eq("type", "ai").order("created_at", { ascending: false }).limit(10), aiUsedThisMonth()]);
  return (
    <>
      <PageHead title="Insights Agent" sub={`Ask questions about your receivables. Answers are grounded in your computed metrics. ${used} / ${plan.aiCredits} AI actions used this month.`} />
      {!aiConfigured() && <p className="mb-6 rounded-xl bg-amber-50 px-4 py-3 text-[14.5px] text-amber-900">AI is not configured on this server yet (GEMINI_API_KEY missing), so questions cannot be answered.</p>}
      <div className="grid gap-6 xl:grid-cols-[1fr_420px]">
        <Card title="Ask a question"><InsightsForm /></Card>
        <Card title="Recent questions">{hist?.length ? <ul className="space-y-5">{hist.map((h) => <li key={h.id}><p className="text-[12.5px] text-navy/45">{new Date(h.created_at).toLocaleString()}</p><p className="text-[15px] font-medium">{h.subject}</p><p className="mt-1 line-clamp-4 whitespace-pre-wrap text-[14px] text-navy/65">{h.body}</p></li>)}</ul> : <p className="text-[15px] text-navy/60">Your question history will appear here.</p>}</Card>
      </div>
    </>
  );
}
