import { outstanding, type Inv } from "./ar";

export interface PaymentIn { amount_cents: number; reference?: string | null; customer_id?: string | null }
export interface Allocation { invoice_id: string; cents: number }
export interface MatchResult { confidence: "high" | "medium" | "none"; reason: string; allocations: Allocation[]; unapplied: number }

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

/**
 * Deterministic cash application.
 * 1. Invoice numbers found in the reference → apply to those invoices (oldest due first), capped at each balance.
 * 2. Else a single open invoice whose balance equals the payment exactly (within the customer if known) → apply.
 * 3. Else: no automatic match (left for a human to apply). Never guesses.
 */
export function matchPayment(p: PaymentIn, invoices: Inv[]): MatchResult {
  const pool = invoices.filter((i) => outstanding(i) > 0 && (!p.customer_id || i.customer_id === p.customer_id));
  const ref = norm(p.reference ?? "");
  let left = p.amount_cents;
  const allocations: Allocation[] = [];

  if (ref) {
    const hits = pool.filter((i) => norm(i.number).length >= 3 && ref.includes(norm(i.number))).sort((a, b) => a.due_date.localeCompare(b.due_date));
    for (const inv of hits) {
      if (left <= 0) break;
      const c = Math.min(left, outstanding(inv)); allocations.push({ invoice_id: inv.id, cents: c }); left -= c;
    }
    if (allocations.length) return { confidence: "high", reason: "Invoice number found in payment reference", allocations, unapplied: left };
  }
  const exact = pool.filter((i) => outstanding(i) === p.amount_cents);
  if (exact.length === 1) return { confidence: "medium", reason: "Amount equals exactly one open invoice", allocations: [{ invoice_id: exact[0].id, cents: p.amount_cents }], unapplied: 0 };
  return { confidence: "none", reason: exact.length > 1 ? "Several invoices share this amount — needs a human decision" : "No invoice number or unique amount match", allocations: [], unapplied: p.amount_cents };
}
