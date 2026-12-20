// Deterministic accounts-receivable maths. No AI involved in any figure.
export interface Inv { id: string; customer_id: string; number: string; amount_cents: number; paid_cents: number; issue_date: string; due_date: string; status: string; currency?: string }

export const DAY = 86_400_000;
export const toDay = (d: string | Date) => { const x = typeof d === "string" ? new Date(d + "T00:00:00Z") : d; return Date.UTC(x.getUTCFullYear(), x.getUTCMonth(), x.getUTCDate()); };
export const today = () => toDay(new Date());
export const outstanding = (i: Inv) => (i.status === "open" ? Math.max(0, Number(i.amount_cents) - Number(i.paid_cents)) : 0);
export const daysOverdue = (i: Inv, now = today()) => Math.max(0, Math.floor((now - toDay(i.due_date)) / DAY));

export const BUCKETS = [
  { key: "current", label: "Not yet due", min: -1, max: 0 },
  { key: "1-30", label: "1–30 days", min: 1, max: 30 },
  { key: "31-60", label: "31–60 days", min: 31, max: 60 },
  { key: "61-90", label: "61–90 days", min: 61, max: 90 },
  { key: "90+", label: "90+ days", min: 91, max: Infinity },
] as const;

export function aging(invs: Inv[], now = today()) {
  const out = BUCKETS.map((b) => ({ ...b, cents: 0, count: 0 }));
  for (const i of invs) {
    const o = outstanding(i); if (!o) continue;
    const d = daysOverdue(i, now);
    const b = out.find((x) => (x.key === "current" ? d === 0 : d >= x.min && d <= x.max))!;
    b.cents += o; b.count += 1;
  }
  return out;
}

export function metrics(invs: Inv[], now = today()) {
  const open = invs.filter((i) => outstanding(i) > 0);
  const totalOutstanding = open.reduce((s, i) => s + outstanding(i), 0);
  const overdue = open.filter((i) => daysOverdue(i, now) > 0);
  const overdueCents = overdue.reduce((s, i) => s + outstanding(i), 0);
  // DSO (countback-free, standard form): outstanding / credit sales over the last 90 days * 90
  const since = now - 90 * DAY;
  const recent = invs.filter((i) => i.status !== "void" && toDay(i.issue_date) >= since).reduce((s, i) => s + Number(i.amount_cents), 0);
  const dso = recent > 0 ? Math.round((totalOutstanding / recent) * 90) : null;
  // Average days late on fully-paid-and-tracked invoices is not stored; report avg age of overdue book instead.
  const avgDaysOverdue = overdue.length ? Math.round(overdue.reduce((s, i) => s + daysOverdue(i, now), 0) / overdue.length) : 0;
  const invoiced90 = recent;
  const collected = invs.filter((i) => toDay(i.issue_date) >= since && i.status !== "void").reduce((s, i) => s + Number(i.paid_cents), 0);
  const collectionRate = invoiced90 > 0 ? Math.round((collected / invoiced90) * 100) : null;
  return { totalOutstanding, overdueCents, overdueCount: overdue.length, openCount: open.length, dso, avgDaysOverdue, collectionRate };
}

export function topDebtors(invs: Inv[], names: Record<string, string>, n = 5, now = today()) {
  const m = new Map<string, { id: string; name: string; cents: number; maxDays: number }>();
  for (const i of invs) {
    const o = outstanding(i); if (!o) continue;
    const e = m.get(i.customer_id) ?? { id: i.customer_id, name: names[i.customer_id] ?? "Unknown", cents: 0, maxDays: 0 };
    e.cents += o; e.maxDays = Math.max(e.maxDays, daysOverdue(i, now)); m.set(i.customer_id, e);
  }
  return [...m.values()].sort((a, b) => b.cents - a.cents).slice(0, n);
}

export const parseMoney = (s: string): number | null => {
  const t = s.replace(/[$,\s]/g, ""); if (!/^\d+(\.\d{1,2})?$/.test(t)) return null;
  return Math.round(parseFloat(t) * 100);
};
export const fmt = (cents: number, cur = "USD") => new Intl.NumberFormat("en-US", { style: "currency", currency: cur, maximumFractionDigits: 2 }).format(cents / 100);
