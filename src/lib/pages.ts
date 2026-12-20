export interface Row { tag: string; title: string; pts: string[]; icon: string }
export interface PageDef {
  slug: string; badge: string; title: [string, string, string]; // before, highlighted, after
  sub: string; meta: string;
  challengeTitle: string; challenge: { t: string; d: string; icon: string }[];
  solutionTitle: string; solutionSub: string; chips: [string, string][];
  rows: Row[]; ctaTitle: string;
}

const base = {
  chips: [["AI", "drafts, never decides"], ["100%", "deterministic figures"]] as [string, string][],
};

export const FEATURES: Record<string, PageDef> = {
  analytics: {
    slug: "features/analytics", badge: "Actionable AR Insights", meta: "Live DSO, aging and an Insights Agent that answers questions about your receivables.",
    title: ["Build your collection strategy with an", "Insights Agent", "that reasons alongside you."],
    sub: "See where cash is stuck and why. Live receivables analytics, plus an agent that answers questions using your own numbers.",
    challengeTitle: "Receivables reporting is usually late, static and detached from action.",
    challenge: [
      { t: "Spreadsheets go stale", d: "By the time a report is exported and formatted, the balances it shows have already changed.", icon: "clock" },
      { t: "Numbers without context", d: "A DSO figure on its own does not say which customers, which invoices or which week to act on.", icon: "chart" },
      { t: "Questions wait for analysts", d: "Simple questions like \"who is most overdue?\" turn into tickets and a day of waiting.", icon: "users" },
    ],
    solutionTitle: "Analytics that update the moment your data does.", solutionSub: "Every metric is computed directly from your invoices and payments, then explained by an agent in plain language.",
    chips: [["5", "aging buckets"], ["Live", "DSO & collection rate"]],
    rows: [
      { tag: "Live metrics", title: "A dashboard built for the questions finance asks every morning.", icon: "chart", pts: ["Outstanding balance, overdue balance and open invoice count", "Days sales outstanding over a rolling 90 days", "Collection rate against recent invoicing", "Average age of the overdue book"] },
      { tag: "Aging report", title: "Spot risk while it is still a 1–30 day problem.", icon: "clock", pts: ["Five buckets from not-yet-due to 90+ days", "Dollar value and invoice count per bucket", "Visual bars that make drift obvious at a glance"] },
      { tag: "Insights Agent", title: "Ask in plain English. Get answers grounded in your data.", icon: "spark", pts: ["\"Which customers should I call first this week?\"", "The agent sees your computed metrics and top debtors, not guesses", "Usage is tracked against your plan's monthly AI actions"] },
    ], ctaTitle: "See your receivables clearly.",
  },
  "cash-collection": {
    slug: "features/cash-collection", badge: "AI-powered AR Automation", meta: "AI-drafted, human-approved collection follow-ups for every overdue invoice.",
    title: ["Collect smarter with", "Collections", "that scale your AR playbook."],
    sub: "Turn collections into an intelligent, context-aware workflow where you own the strategy and AI handles the drafting.",
    challengeTitle: "Traditional dunning wasn't built for relationship-aware collections.",
    challenge: [
      { t: "One template for everyone", d: "The same stiff reminder goes to your best customer and your slowest, and both notice.", icon: "mail" },
      { t: "No memory of past contact", d: "Without a timeline, teams double-chase paid invoices or miss accounts that have gone quiet.", icon: "clock" },
      { t: "Manual effort doesn't scale", d: "Writing each follow-up by hand takes hours that growing teams no longer have.", icon: "users" },
    ],
    solutionTitle: "A collections workflow built for real-world complexity.", solutionSub: "Pick any overdue invoice, generate a draft in the right tone, review it, send it and log it, in one flow.",
    chips: [["1-click", "AI reminder drafts"], ["Every", "message logged"]],
    rows: [
      { tag: "Overdue queue", title: "Every overdue invoice, ranked by what matters.", icon: "clock", pts: ["Invoices sorted by days overdue and amount", "Customer, contact and balance visible at a glance", "Paid invoices disappear from the queue instantly"] },
      { tag: "AI drafting", title: "A tailored message for each account, in seconds.", icon: "spark", pts: ["Tone shifts with age: friendly, firm or final notice", "Structured output validated before you ever see it", "Edit freely, then open in your mail client with one click"] },
      { tag: "Activity timeline", title: "A permanent record of every touchpoint.", icon: "file", pts: ["Reminders and notes attached to the customer", "Know who was contacted, when and about what", "Sales and success can see exactly what finance said"] },
    ], ctaTitle: "Put collections on rails.",
  },
  payments: {
    slug: "features/payments", badge: "Modern B2B Payments", meta: "Track every payment and give customers a clear, trustworthy way to settle invoices.",
    title: ["Make getting paid a", "seamless", "experience for B2B customers."],
    sub: "Record every payment, apply it correctly and keep a clean ledger per customer, so settling up is never a back-and-forth.",
    challengeTitle: "B2B payment experiences are still stuck in email threads.",
    challenge: [
      { t: "Remittance in a black box", d: "Money lands in the bank and nobody is sure which invoices it was for.", icon: "card" },
      { t: "Partial and short payments", d: "Balances drift when payments don't match invoices exactly and nothing tracks the difference.", icon: "dollar" },
      { t: "Customers can't see their status", d: "Without a clear ledger, every question becomes an email to your team.", icon: "mail" },
    ],
    solutionTitle: "One ledger that always tells the truth.", solutionSub: "Payments, invoices and balances stay consistent because every receipt is applied by tested, deterministic logic.",
    chips: [["Partial", "payments supported"], ["Over", "payments flagged"]],
    rows: [
      { tag: "Payment ledger", title: "Every receipt recorded, dated and attributed.", icon: "card", pts: ["Amount, method, reference and receipt date", "Applied vs unapplied amounts visible per payment", "Linked back to customer and invoices"] },
      { tag: "Correct balances", title: "Invoices settle exactly when they should.", icon: "check", pts: ["Partial payments reduce the balance, not the invoice", "Fully paid invoices close automatically", "Overpayments stay visible as unapplied credit"] },
      { tag: "Secure billing", title: "Your plan is paid for on Stripe-hosted checkout.", icon: "shield", pts: ["Card details never touch PaidFaster servers", "Plan access granted only after verified payment confirmation", "Billing page shows your plan, limits and usage"] },
    ], ctaTitle: "Give every payment a home.",
  },
  "cash-application": {
    slug: "features/cash-application", badge: "Smart Cash Application", meta: "Match payments to invoices automatically with transparent, deterministic reconciliation.",
    title: ["Match payments to invoices automatically with", "smart reconciliation.", ""],
    sub: "Stop the end-of-month scramble. PaidFaster applies payments to the right invoices and tells you why, or leaves them for you when unsure.",
    challengeTitle: "Manual reconciliation is slow, error-prone and easy to put off.",
    challenge: [
      { t: "Hours lost to matching", d: "Finance teams still compare bank lines to invoice lists by hand.", icon: "clock" },
      { t: "Wrong matches hide problems", d: "A guessed match can mark the wrong invoice paid and trigger the wrong follow-up.", icon: "dollar" },
      { t: "Unapplied cash piles up", d: "Unmatched receipts make balances look worse than they really are.", icon: "file" },
    ],
    solutionTitle: "Confident matches applied, uncertain ones escalated.", solutionSub: "Matching is rule-based and explainable. If the evidence isn't strong enough, the payment waits for you.",
    chips: [["High", "confidence: invoice # found"], ["0", "guesses"]],
    rows: [
      { tag: "Reference matching", title: "Invoice numbers in the reference are applied first.", icon: "link", pts: ["Case- and punctuation-insensitive search", "Multiple invoices in one payment are supported", "Oldest due date paid first"] },
      { tag: "Exact-amount fallback", title: "A unique exact amount is a safe second signal.", icon: "check", pts: ["Only applied when exactly one open invoice matches", "Ambiguous amounts are never auto-applied", "Every match records its reason"] },
      { tag: "Manual apply", title: "You stay in control of everything else.", icon: "users", pts: ["Choose the invoice for any unapplied payment", "Partial application supported", "Balances and statuses update instantly"] },
    ], ctaTitle: "Close the books faster.",
  },
};

const sol = (slug: string, badge: string, h: [string, string, string], sub: string, meta: string, rows: Row[]): PageDef => ({
  slug: `solutions/${slug}`, badge, title: h, sub, meta, ...base,
  challengeTitle: "Receivables are too important to run on spreadsheets and goodwill.",
  challenge: [
    { t: "Fragmented tools", d: "Invoices in one place, payments in another and follow-ups in an inbox.", icon: "file" },
    { t: "Reactive follow-up", d: "Teams chase what is already late instead of seeing risk early.", icon: "clock" },
    { t: "Strained relationships", d: "Generic reminders damage the customer relationships you worked to build.", icon: "users" },
  ],
  solutionTitle: "One platform from invoice to cash.", solutionSub: "Customers, invoices, payments, reminders and analytics, connected, so the whole team works from the same facts.",
  rows, ctaTitle: "Start collecting smarter.",
});

export const SOLUTIONS: Record<string, PageDef> = {
  "financial-relationship-management": sol("financial-relationship-management", "Financial Relationship Management", ["Run receivables as a", "relationship", "not a chase."], "Financial Relationship Management puts customer context at the centre of order-to-cash, so getting paid strengthens trust.", "Run receivables around customer relationships with PaidFaster.", [
    { tag: "Context", title: "Every account has a story. See it before you reach out.", icon: "users", pts: ["Terms, contacts and history on one record", "Reminders tuned to how late and how large", "Notes visible to the whole team"] },
    { tag: "Coordination", title: "Finance, sales and success on the same page.", icon: "bell", pts: ["Shared customer timeline", "Notifications for what needs attention", "No more duplicate chasing"] },
    { tag: "Trust", title: "Accurate balances, every time.", icon: "shield", pts: ["Deterministic matching", "Clear ledgers per customer", "No surprise reminders on paid invoices"] },
  ]),
  "accounts-receivable-management": sol("accounts-receivable-management", "Accounts Receivable Management", ["Manage every invoice from issue to", "settled", ""], "Track customers, invoices and payments in one tidy workspace, with live aging and status always up to date.", "Accounts receivable management software with live aging, DSO and payment tracking.", [
    { tag: "Invoice tracking", title: "Know the status of every invoice instantly.", icon: "file", pts: ["Open, overdue, paid and void states", "Due dates and balances per invoice", "CSV import for bulk onboarding"] },
    { tag: "Customer ledger", title: "A full picture per customer.", icon: "users", pts: ["Outstanding balance and oldest invoice", "Payments and reminders on one timeline", "Payment terms stored on the account"] },
    { tag: "Reporting", title: "Metrics that match how finance talks.", icon: "chart", pts: ["DSO, collection rate, aging", "Top debtors ranking", "Always computed from source data"] },
  ]),
  "accounts-receivable-automation": sol("accounts-receivable-automation", "Accounts Receivable Automation", ["Automate the", "repetitive", "parts of AR."], "Let software draft, match and surface so your team spends time on the conversations that actually need a person.", "Automate reminders drafting and payment matching for accounts receivable.", [
    { tag: "Drafting", title: "Follow-ups written for you.", icon: "spark", pts: ["AI drafts per overdue invoice", "Tone chosen by age of debt", "You review before anything is sent"] },
    { tag: "Matching", title: "Payments applied automatically.", icon: "link", pts: ["Reference and amount rules", "Explainable results", "Edge cases escalated"] },
    { tag: "Guardrails", title: "Automation you can trust.", icon: "shield", pts: ["Figures never come from AI", "Validated, structured AI output", "Plan-based usage limits"] },
  ]),
  "b2b-payment-software": sol("b2b-payment-software", "B2B Payment Software", ["Make B2B payments", "easy to track", "and easy to apply."], "Record B2B receipts across methods and keep invoices, balances and ledgers perfectly in step.", "B2B payment tracking and reconciliation software.", [
    { tag: "Receipts", title: "Every payment method in one ledger.", icon: "card", pts: ["Bank transfer, card, cheque and more", "References captured for matching", "Dated and attributed"] },
    { tag: "Application", title: "Invoices updated the moment cash lands.", icon: "check", pts: ["Partial and multi-invoice payments", "Overpayments visible as credit", "Status changes automatically"] },
    { tag: "Visibility", title: "Cash position you can read at a glance.", icon: "chart", pts: ["Recent payments on the dashboard", "Collection rate over 90 days", "Per-customer payment history"] },
  ]),
  "debt-collection-software": sol("debt-collection-software", "Debt Collection Management", ["Collect overdue balances without", "burning bridges.", ""], "Escalate sensibly. From first nudge to final notice with a clear record of every step.", "Debt collection management software for B2B receivables.", [
    { tag: "Prioritise", title: "Work the right accounts first.", icon: "clock", pts: ["Ranked by days overdue and amount", "Aging buckets highlight 60+ day risk", "Top-debtor view"] },
    { tag: "Escalate", title: "Tone that matches the situation.", icon: "mail", pts: ["Friendly, firm and final-notice drafts", "Edit before sending", "Everything logged to the timeline"] },
    { tag: "Document", title: "A defensible record of effort.", icon: "file", pts: ["Timestamped reminders", "Notes on every conversation", "Exportable history on the roadmap"] },
  ]),
};
