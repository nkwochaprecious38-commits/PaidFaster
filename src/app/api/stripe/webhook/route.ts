import Stripe from "stripe";
import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/server";
import { planForAmount } from "@/lib/plans";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Plan access is granted ONLY from here, after Stripe's signature is verified.
 * A redirect back from Stripe Checkout proves nothing and never changes a plan.
 */
export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) return NextResponse.json({ error: "Webhook not configured" }, { status: 503 });
  const sig = req.headers.get("stripe-signature");
  if (!sig) return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  const raw = await req.text();
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "sk_not_used_for_verification");
  let event: Stripe.Event;
  try { event = stripe.webhooks.constructEvent(raw, sig, secret); }
  catch { return NextResponse.json({ error: "Invalid signature" }, { status: 400 }); }

  const db = supabaseAdmin();
  if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
    const s = event.data.object as Stripe.Checkout.Session;
    const uid = s.client_reference_id;
    const plan = planForAmount(s.amount_total);
    if (s.payment_status === "paid" && uid && plan) {
      const { error } = await db.from("pf_subscriptions").upsert({
        user_id: uid, plan, status: "active", amount_cents: s.amount_total,
        stripe_customer_id: typeof s.customer === "string" ? s.customer : null, stripe_session_id: s.id, updated_at: new Date().toISOString(),
      });
      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
      await db.from("pf_notifications").insert({ user_id: uid, title: "Plan activated", body: `Your ${plan} plan is now active. Thank you!` });
    }
  } else if (event.type === "customer.subscription.deleted") {
    const sub = event.data.object as Stripe.Subscription;
    const cust = typeof sub.customer === "string" ? sub.customer : sub.customer.id;
    await db.from("pf_subscriptions").update({ plan: "free", status: "active", updated_at: new Date().toISOString() }).eq("stripe_customer_id", cust);
  }
  return NextResponse.json({ received: true });
}
