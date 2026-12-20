import { redirect } from "next/navigation";
import { cache } from "react";
import { supabaseServer } from "./supabase/server";
import { PLANS, type PlanId } from "./plans";

export const getCtx = cache(async () => {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect("/login");
  const [{ data: sub }, { data: profile }] = await Promise.all([
    sb.from("pf_subscriptions").select("plan,status").eq("user_id", user.id).maybeSingle(),
    sb.from("pf_profiles").select("full_name,company").eq("id", user.id).maybeSingle(),
  ]);
  // First visit: create the profile row from sign-up metadata (no database trigger is used).
  let prof = profile;
  if (!prof) {
    const m = (user.user_metadata ?? {}) as { full_name?: string; company?: string };
    const row = { id: user.id, full_name: m.full_name ?? null, company: m.company ?? null };
    await sb.from("pf_profiles").upsert(row, { onConflict: "id" });
    prof = { full_name: row.full_name, company: row.company };
  }
  // A missing subscription row (or any inactive one) means the Free plan.
  const id = (sub && sub.status === "active" ? sub.plan : "free") as PlanId;
  return { sb, user, profile: prof, plan: PLANS[id in PLANS ? id : "free"] };
});

export async function aiUsedThisMonth() {
  const { sb, user } = await getCtx();
  const start = new Date(); start.setUTCDate(1); start.setUTCHours(0, 0, 0, 0);
  const { count } = await sb.from("pf_ai_usage").select("id", { count: "exact", head: true }).eq("user_id", user.id).gte("created_at", start.toISOString());
  return count ?? 0;
}
