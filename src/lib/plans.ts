export type PlanId = "free" | "starter" | "grow" | "scale";

export interface Plan {
  id: PlanId;
  name: string;
  price: number | null; // USD / month
  blurb: string;
  link: string | undefined;
  maxInvoices: number | null; // active (non-void) invoices; null = unlimited
  aiCredits: number; // AI actions per calendar month
  features: string[];
  lead: string;
}

// Limits are product decisions made here in one place. Prices are the ones supplied for launch.
export const PLANS: Record<PlanId, Plan> = {
  free: {
    id: "free", name: "Free", price: 0, blurb: "Explore your receivables", link: undefined,
    maxInvoices: 25, aiCredits: 5, lead: "Includes…",
    features: ["Up to 25 invoices", "Unlimited customers", "Live AR analytics & aging", "5 AI actions / month"],
  },
  starter: {
    id: "starter", name: "Starter", price: 47, blurb: "For lean finance teams getting paid on time", link: process.env.NEXT_PUBLIC_STRIPE_LINK_STARTER,
    maxInvoices: 500, aiCredits: 50, lead: "Includes…",
    features: ["Up to 500 active invoices", "Unlimited customers & seats", "Automatic payment matching", "AI-drafted reminders", "50 AI actions / month", "Email support"],
  },
  grow: {
    id: "grow", name: "Grow", price: 57, blurb: "For growing teams that need more reach", link: process.env.NEXT_PUBLIC_STRIPE_LINK_GROW,
    maxInvoices: 2500, aiCredits: 200, lead: "Everything in Starter, plus…",
    features: ["Up to 2,500 active invoices", "200 AI actions / month", "Insights Agent Q&A on your data", "CSV bulk import", "Priority support"],
  },
  scale: {
    id: "scale", name: "Scale", price: 97, blurb: "For high-volume receivables operations", link: process.env.NEXT_PUBLIC_STRIPE_LINK_SCALE,
    maxInvoices: null, aiCredits: 1000, lead: "Everything in Grow, plus…",
    features: ["Unlimited invoices", "1,000 AI actions / month", "Collections Agent for every overdue account", "Dedicated onboarding", "Priority support"],
  },
};
export const PAID_PLANS: PlanId[] = ["starter", "grow", "scale"];

/** Plan implied by a Stripe checkout amount (cents) — used by the verified webhook. */
export function planForAmount(cents: number | null | undefined): PlanId | null {
  const hit = PAID_PLANS.find((p) => PLANS[p].price! * 100 === cents);
  return hit ?? null;
}
