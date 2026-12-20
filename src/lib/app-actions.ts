"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { getCtx, aiUsedThisMonth } from "./ctx";
import { parseMoney, outstanding, daysOverdue, metrics, aging, topDebtors, fmt, type Inv } from "./ar";
import { matchPayment } from "./cash-app";
import { geminiJSON, geminiText, ReminderSchema, REMINDER_RESPONSE, tone, AiError } from "./gemini";
import { parseCsv } from "./csv";
import type { FormState } from "./auth-actions";

const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use a valid date");
const money = z.string().transform((s, ctx) => { const c = parseMoney(s); if (c === null || c <= 0) { ctx.addIssue({ code: "custom", message: "Enter a valid amount, e.g. 1250.00" }); return z.NEVER; } return c; });
const fail = (e: unknown): FormState => ({ error: e instanceof z.ZodError ? e.issues[0].message : e instanceof Error ? e.message : "Something went wrong" });
const notify = async (title: string, body?: string) => { const { sb, user } = await getCtx(); await sb.from("pf_notifications").insert({ user_id: user.id, title, body }); };

// ---------- Customers ----------
const CustomerS = z.object({ name: z.string().trim().min(1, "Enter a customer name").max(150), email: z.string().trim().email("Enter a valid email").optional().or(z.literal("")), contact_name: z.string().trim().max(120).optional(), phone: z.string().trim().max(40).optional(), payment_terms: z.coerce.number().int().min(0).max(365).default(30) });
export async function createCustomer(_: FormState, fd: FormData): Promise<FormState> {
  try {
    const p = CustomerS.parse(Object.fromEntries(fd)); const { sb, user } = await getCtx();
    const { error } = await sb.from("pf_customers").insert({ ...p, email: p.email || null, user_id: user.id });
    if (error) throw error;
  } catch (e) { return fail(e); }
  revalidatePath("/customers"); return { ok: "Customer added." };
}
export async function updateCustomer(id: string, _: FormState, fd: FormData): Promise<FormState> {
  try {
    const p = CustomerS.parse(Object.fromEntries(fd)); const { sb } = await getCtx();
    const { error } = await sb.from("pf_customers").update({ ...p, email: p.email || null, notes: String(fd.get("notes") ?? "").slice(0, 2000) }).eq("id", id);
    if (error) throw error;
  } catch (e) { return fail(e); }
  revalidatePath(`/customers/${id}`); return { ok: "Saved." };
}
export async function deleteCustomer(id: string) {
  const { sb } = await getCtx(); await sb.from("pf_customers").delete().eq("id", id); revalidatePath("/customers"); redirect("/customers");
}
export async function addNote(customerId: string, _: FormState, fd: FormData): Promise<FormState> {
  try {
    const body = z.string().trim().min(1, "Write a note first").max(2000).parse(fd.get("body")); const { sb, user } = await getCtx();
    const { error } = await sb.from("pf_activities").insert({ user_id: user.id, customer_id: customerId, type: "note", subject: "Note", body });
    if (error) throw error;
  } catch (e) { return fail(e); }
  revalidatePath(`/customers/${customerId}`); return { ok: "Note added." };
}

// ---------- Invoices ----------
async function activeInvoiceCount() { const { sb, user } = await getCtx(); const { count } = await sb.from("pf_invoices").select("id", { count: "exact", head: true }).eq("user_id", user.id).neq("status", "void"); return count ?? 0; }
const limitMsg = (max: number) => `Your plan includes up to ${max.toLocaleString()} active invoices. Upgrade on the Billing page to add more.`;

const InvoiceS = z.object({ customer_id: z.string().uuid("Choose a customer"), number: z.string().trim().min(1, "Enter an invoice number").max(60), amount: money, issue_date: date, due_date: date });
export async function createInvoice(_: FormState, fd: FormData): Promise<FormState> {
  try {
    const p = InvoiceS.parse(Object.fromEntries(fd)); const { sb, user, plan } = await getCtx();
    if (p.due_date < p.issue_date) throw new Error("Due date cannot be before the issue date");
    if (plan.maxInvoices !== null && (await activeInvoiceCount()) >= plan.maxInvoices) throw new Error(limitMsg(plan.maxInvoices));
    const { error } = await sb.from("pf_invoices").insert({ user_id: user.id, customer_id: p.customer_id, number: p.number, amount_cents: p.amount, issue_date: p.issue_date, due_date: p.due_date });
    if (error) throw new Error(error.code === "23505" ? `Invoice ${p.number} already exists` : error.message);
  } catch (e) { return fail(e); }
  revalidatePath("/invoices"); revalidatePath("/dashboard"); return { ok: "Invoice created." };
}
export async function setInvoiceStatus(id: string, status: "paid" | "void" | "open") {
  const { sb } = await getCtx();
  const { data: inv } = await sb.from("pf_invoices").select("amount_cents,paid_cents").eq("id", id).single(); if (!inv) return;
  const patch = status === "paid" ? { status, paid_cents: inv.amount_cents } : status === "open" ? { status, paid_cents: Math.min(Number(inv.paid_cents), Number(inv.amount_cents) - 1) } : { status };
  await sb.from("pf_invoices").update(patch).eq("id", id);
  ["/invoices", "/dashboard", "/collections", "/analytics"].forEach((p) => revalidatePath(p));
}
export async function deleteInvoice(id: string) { const { sb } = await getCtx(); await sb.from("pf_invoices").delete().eq("id", id); revalidatePath("/invoices"); revalidatePath("/dashboard"); }

export async function importCsv(_: FormState, fd: FormData): Promise<FormState> {
  try {
    const f = fd.get("file"); if (!(f instanceof File) || f.size === 0) throw new Error("Choose a CSV file");
    if (f.size > 1_000_000) throw new Error("File is too large (max 1 MB)");
    const rows = parseCsv(await f.text()); if (rows.length < 2) throw new Error("The file has no data rows");
    const head = rows[0].map((h) => h.trim().toLowerCase().replace(/\s+/g, "_"));
    const need = ["customer_name", "invoice_number", "amount", "due_date"]; const miss = need.filter((n) => !head.includes(n));
    if (miss.length) throw new Error(`Missing column(s): ${miss.join(", ")}`);
    if (rows.length - 1 > 2000) throw new Error("Max 2,000 rows per import");
    const { sb, user, plan } = await getCtx();
    let room = plan.maxInvoices === null ? Infinity : plan.maxInvoices - (await activeInvoiceCount());
    const { data: existing } = await sb.from("pf_customers").select("id,name"); const byName = new Map((existing ?? []).map((c) => [c.name.toLowerCase(), c.id as string]));
    const { data: exInv } = await sb.from("pf_invoices").select("number"); const seen = new Set((exInv ?? []).map((i) => i.number));
    const skipped: string[] = []; const toInsert: object[] = [];
    for (const [n, r] of rows.slice(1).entries()) {
      const g = (k: string) => (r[head.indexOf(k)] ?? "").trim(); const line = n + 2;
      const cents = parseMoney(g("amount")); const due = g("due_date"); const issue = g("issue_date") || new Date().toISOString().slice(0, 10);
      if (!g("customer_name") || !g("invoice_number")) { skipped.push(`Line ${line}: missing customer or invoice number`); continue; }
      if (cents === null || cents <= 0) { skipped.push(`Line ${line}: invalid amount`); continue; }
      if (!/^\d{4}-\d{2}-\d{2}$/.test(due) || !/^\d{4}-\d{2}-\d{2}$/.test(issue)) { skipped.push(`Line ${line}: dates must be YYYY-MM-DD`); continue; }
      if (seen.has(g("invoice_number"))) { skipped.push(`Line ${line}: invoice ${g("invoice_number")} already exists`); continue; }
      if (room <= 0) { skipped.push(`Line ${line}: plan invoice limit reached`); continue; }
      const key = g("customer_name").toLowerCase(); let cid = byName.get(key);
      if (!cid) { const { data: c, error } = await sb.from("pf_customers").insert({ user_id: user.id, name: g("customer_name"), email: g("customer_email") || null }).select("id").single(); if (error || !c) { skipped.push(`Line ${line}: could not create customer`); continue; } cid = c.id; byName.set(key, cid!); }
      seen.add(g("invoice_number")); room--;
      toInsert.push({ user_id: user.id, customer_id: cid, number: g("invoice_number"), amount_cents: cents, issue_date: issue, due_date: due });
    }
    if (toInsert.length) { const { error } = await sb.from("pf_invoices").insert(toInsert); if (error) throw error; }
    await notify("CSV import finished", `${toInsert.length} invoice(s) imported, ${skipped.length} skipped.`);
    revalidatePath("/invoices"); revalidatePath("/customers"); revalidatePath("/dashboard");
    return { ok: `Imported ${toInsert.length} invoice(s).${skipped.length ? ` Skipped ${skipped.length}: ${skipped.slice(0, 5).join("; ")}${skipped.length > 5 ? "…" : ""}` : ""}` };
  } catch (e) { return fail(e); }
}

// ---------- Payments & cash application ----------
async function applyAllocations(paymentId: string, allocs: { invoice_id: string; cents: number }[], customerId?: string | null) {
  const { sb, user } = await getCtx(); let applied = 0;
  for (const a of allocs) {
    const { data: inv } = await sb.from("pf_invoices").select("id,amount_cents,paid_cents,status,number").eq("id", a.invoice_id).single(); if (!inv || inv.status !== "open") continue;
    const room = Number(inv.amount_cents) - Number(inv.paid_cents); const c = Math.min(a.cents, room); if (c <= 0) continue;
    const paid = Number(inv.paid_cents) + c;
    await sb.from("pf_invoices").update({ paid_cents: paid, status: paid >= Number(inv.amount_cents) ? "paid" : "open" }).eq("id", inv.id);
    await sb.from("pf_activities").insert({ user_id: user.id, customer_id: customerId ?? null, invoice_id: inv.id, type: "payment", subject: `Payment applied to ${inv.number}`, body: fmt(c) });
    applied += c;
  }
  const { data: p } = await sb.from("pf_payments").select("applied_cents,invoice_id").eq("id", paymentId).single();
  await sb.from("pf_payments").update({ applied_cents: Number(p?.applied_cents ?? 0) + applied, invoice_id: allocs[0]?.invoice_id ?? p?.invoice_id ?? null }).eq("id", paymentId);
  return applied;
}

const PaymentS = z.object({ amount: money, received_at: date, reference: z.string().trim().max(200).optional(), method: z.enum(["bank_transfer", "card", "cheque", "cash", "other"]), customer_id: z.string().uuid().optional().or(z.literal("")) });
export async function recordPayment(_: FormState, fd: FormData): Promise<FormState> {
  let msg = "";
  try {
    const p = PaymentS.parse(Object.fromEntries(fd)); const { sb, user } = await getCtx();
    const { data: invs } = await sb.from("pf_invoices").select("*").eq("status", "open");
    const m = matchPayment({ amount_cents: p.amount, reference: p.reference, customer_id: p.customer_id || null }, (invs ?? []) as Inv[]);
    const { data: pay, error } = await sb.from("pf_payments").insert({ user_id: user.id, customer_id: p.customer_id || null, amount_cents: p.amount, received_at: p.received_at, reference: p.reference || null, method: p.method }).select("id").single();
    if (error || !pay) throw error ?? new Error("Could not record payment");
    let cust = p.customer_id || null;
    if (m.allocations.length) {
      cust = cust ?? (invs ?? []).find((i) => i.id === m.allocations[0].invoice_id)?.customer_id ?? null;
      if (cust) await sb.from("pf_payments").update({ customer_id: cust }).eq("id", pay.id);
      await applyAllocations(pay.id, m.allocations, cust);
      msg = `Payment recorded and applied automatically (${m.reason}).${m.unapplied ? ` ${fmt(m.unapplied)} left unapplied.` : ""}`;
      await notify("Payment applied", `${fmt(p.amount)}: ${m.reason}`);
    } else { msg = `Payment recorded but not applied: ${m.reason}. Apply it manually below.`; await notify("Payment needs review", `${fmt(p.amount)} could not be matched automatically.`); }
  } catch (e) { return fail(e); }
  ["/payments", "/invoices", "/dashboard", "/collections"].forEach((x) => revalidatePath(x)); return { ok: msg };
}
export async function applyManually(paymentId: string, _: FormState, fd: FormData): Promise<FormState> {
  try {
    const invoiceId = z.string().uuid("Choose an invoice").parse(fd.get("invoice_id")); const { sb } = await getCtx();
    const { data: p } = await sb.from("pf_payments").select("amount_cents,applied_cents,customer_id").eq("id", paymentId).single(); if (!p) throw new Error("Payment not found");
    const left = Number(p.amount_cents) - Number(p.applied_cents); if (left <= 0) throw new Error("This payment is already fully applied");
    const applied = await applyAllocations(paymentId, [{ invoice_id: invoiceId, cents: left }], p.customer_id);
    if (!applied) throw new Error("That invoice has nothing left to pay");
  } catch (e) { return fail(e); }
  ["/payments", "/invoices", "/dashboard", "/collections"].forEach((x) => revalidatePath(x)); return { ok: "Applied." };
}

// ---------- AI ----------
async function spendCredit(kind: string) {
  const { sb, user, plan } = await getCtx(); const used = await aiUsedThisMonth();
  if (used >= plan.aiCredits) throw new Error(`You have used all ${plan.aiCredits} AI actions on the ${plan.name} plan this month. Upgrade on the Billing page for more.`);
  return async () => { await sb.from("pf_ai_usage").insert({ user_id: user.id, kind }); };
}

export async function draftReminder(invoiceId: string, _: FormState, __: FormData): Promise<FormState> {
  try {
    const { sb, user, profile } = await getCtx();
    const { data: inv } = await sb.from("pf_invoices").select("*, customers:pf_customers(name,contact_name,email)").eq("id", invoiceId).single(); if (!inv) throw new Error("Invoice not found");
    const days = daysOverdue(inv as Inv), owed = outstanding(inv as Inv); if (!owed) throw new Error("This invoice has nothing outstanding");
    const charge = await spendCredit("reminder");
    const c = inv.customers as { name: string; contact_name: string | null };
    const out = await geminiJSON(
      "You write accounts-receivable payment reminder emails for a B2B finance team. Use ONLY the facts provided; never invent amounts, dates, links or bank details. Do not include a signature block beyond the sender's name. Keep it under 150 words.",
      `Sender: ${profile?.full_name ?? "Accounts Receivable"} at ${profile?.company || "our company"}\nCustomer: ${c.name}\nContact: ${c.contact_name ?? "there"}\nInvoice: ${inv.number}\nAmount outstanding: ${fmt(owed, inv.currency)}\nDue date: ${inv.due_date}\nDays overdue: ${days}\nTone: ${tone(days)}`,
      ReminderSchema, REMINDER_RESPONSE);
    await charge();
    await sb.from("pf_activities").insert({ user_id: user.id, customer_id: inv.customer_id, invoice_id: inv.id, type: "reminder", subject: out.subject, body: out.body });
    await notify("Reminder drafted", `${c.name}: ${inv.number}`);
  } catch (e) { return e instanceof AiError || e instanceof Error ? { error: e.message } : fail(e); }
  revalidatePath("/collections"); revalidatePath(`/collections/${invoiceId}`); return { ok: "Draft created." };
}

export async function askInsights(_: FormState & { answer?: string }, fd: FormData): Promise<FormState & { answer?: string }> {
  try {
    const q = z.string().trim().min(5, "Ask a full question").max(500).parse(fd.get("question")); const { sb, user } = await getCtx();
    const charge = await spendCredit("insight");
    const { data: invs } = await sb.from("pf_invoices").select("*"); const { data: cs } = await sb.from("pf_customers").select("id,name,payment_terms");
    const names = Object.fromEntries((cs ?? []).map((c) => [c.id, c.name])); const I = (invs ?? []) as Inv[];
    const m = metrics(I), ag = aging(I).map((b) => `${b.label}: ${fmt(b.cents)} (${b.count} invoices)`), td = topDebtors(I, names, 8).map((d) => `${d.name}: ${fmt(d.cents)} owed, oldest ${d.maxDays} days overdue`);
    const answer = await geminiText(
      "You are PaidFaster's Insights Agent for a B2B finance team. Answer ONLY from the data provided. If the data does not contain the answer, say so. Do not invent figures. Be concise (under 180 words), concrete and actionable; use short bullet points where helpful.",
      `DATA (computed deterministically)\nOutstanding: ${fmt(m.totalOutstanding)}\nOverdue: ${fmt(m.overdueCents)} across ${m.overdueCount} invoices\nOpen invoices: ${m.openCount}\nDSO (90d): ${m.dso ?? "n/a"}\nCollection rate (90d): ${m.collectionRate ?? "n/a"}%\nAvg days overdue: ${m.avgDaysOverdue}\nAging:\n${ag.join("\n")}\nTop debtors:\n${td.join("\n") || "none"}\n\nQUESTION: ${q}`);
    await charge();
    await sb.from("pf_activities").insert({ user_id: user.id, type: "ai", subject: q, body: answer });
    revalidatePath("/insights"); return { ok: "Answered.", answer };
  } catch (e) { return { error: e instanceof Error ? e.message : "Something went wrong" }; }
}

// ---------- Settings / notifications ----------
export async function updateProfile(_: FormState, fd: FormData): Promise<FormState> {
  try {
    const p = z.object({ full_name: z.string().trim().min(1, "Enter your name").max(100), company: z.string().trim().max(120) }).parse(Object.fromEntries(fd)); const { sb, user } = await getCtx();
    const { error } = await sb.from("pf_profiles").upsert({ id: user.id, ...p }, { onConflict: "id" }); if (error) throw error;
  } catch (e) { return fail(e); }
  revalidatePath("/", "layout"); return { ok: "Profile saved." };
}
export async function changePassword(_: FormState, fd: FormData): Promise<FormState> {
  try {
    const pw = z.string().min(8, "Password must be at least 8 characters").max(72).parse(fd.get("password"));
    if (pw !== fd.get("confirm")) throw new Error("Passwords do not match");
    const { sb } = await getCtx(); const { error } = await sb.auth.updateUser({ password: pw }); if (error) throw error;
  } catch (e) { return fail(e); }
  return { ok: "Password updated." };
}
export async function markAllRead() { const { sb, user } = await getCtx(); await sb.from("pf_notifications").update({ read: true }).eq("user_id", user.id).eq("read", false); revalidatePath("/", "layout"); }
