import test from "node:test";
import assert from "node:assert/strict";
import { aging, metrics, parseMoney, daysOverdue, type Inv } from "../src/lib/ar";
import { matchPayment } from "../src/lib/cash-app";
import { planForAmount } from "../src/lib/plans";

const NOW = Date.UTC(2026, 5, 30);
const inv = (o: Partial<Inv>): Inv => ({ id: "i", customer_id: "c", number: "INV-1", amount_cents: 10000, paid_cents: 0, issue_date: "2026-05-01", due_date: "2026-06-01", status: "open", ...o });

test("overdue days", () => assert.equal(daysOverdue(inv({}), NOW), 29));
test("aging buckets", () => {
  const a = aging([inv({}), inv({ id: "2", due_date: "2026-07-10" }), inv({ id: "3", due_date: "2026-03-01", amount_cents: 500 })], NOW);
  assert.equal(a[0].cents, 10000); assert.equal(a[1].cents, 10000); assert.equal(a[4].cents, 500);
});
test("paid and void invoices excluded", () => assert.equal(aging([inv({ status: "paid", paid_cents: 10000 }), inv({ id: "v", status: "void" })], NOW).reduce((s, b) => s + b.cents, 0), 0));
test("metrics", () => { const m = metrics([inv({ issue_date: "2026-06-01" })], NOW); assert.equal(m.totalOutstanding, 10000); assert.equal(m.dso, 90); });
test("money parsing", () => { assert.equal(parseMoney("$1,234.50"), 123450); assert.equal(parseMoney("12.345"), null); assert.equal(parseMoney("abc"), null); });
test("match by reference", () => { const r = matchPayment({ amount_cents: 10000, reference: "Payment inv-1 thanks" }, [inv({})]); assert.equal(r.confidence, "high"); assert.equal(r.allocations[0].cents, 10000); });
test("overpayment leaves unapplied", () => { const r = matchPayment({ amount_cents: 15000, reference: "INV-1" }, [inv({})]); assert.equal(r.unapplied, 5000); });
test("exact unique amount", () => assert.equal(matchPayment({ amount_cents: 10000 }, [inv({})]).confidence, "medium"));
test("ambiguous amount never guessed", () => assert.equal(matchPayment({ amount_cents: 10000 }, [inv({}), inv({ id: "2", number: "INV-2" })]).confidence, "none"));
test("plan from amount", () => { assert.equal(planForAmount(4700), "starter"); assert.equal(planForAmount(5700), "grow"); assert.equal(planForAmount(9700), "scale"); assert.equal(planForAmount(100), null); });
