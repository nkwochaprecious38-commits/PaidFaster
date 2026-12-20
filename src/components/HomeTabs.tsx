"use client";
import { useState } from "react";
import { Icon } from "./Icon";
import { PillField } from "./Decor";

const TABS = [
  { n: "01", label: "Gain valuable insights", icon: "chart", title: "Know exactly where your cash is stuck.", pts: ["DSO, overdue balance and a five-bucket aging report calculated live from your invoices", "Top debtors ranked by what they owe and how late they are", "Ask the Insights Agent a question and get an answer grounded in your own numbers"] },
  { n: "02", label: "Process your collection", icon: "mail", title: "Follow up on every overdue invoice, without the busywork.", pts: ["One-click reminder drafts written for each customer and each invoice", "Tone adapts to how overdue the balance is, from friendly nudge to firm notice", "Every reminder is logged to the customer timeline so nothing is sent twice by accident"] },
  { n: "03", label: "Help your customers pay you", icon: "card", title: "Make paying you the easy part of their week.", pts: ["Payments applied to the right invoices the moment you record them", "Matching by invoice number or by exact unique amount, never by guesswork", "A clear ledger per customer, so questions are answered in seconds"] },
];

export function HomeTabs() {
  const [i, setI] = useState(0);
  const t = TABS[i];
  return (
    <div className="container-x pb-28 pt-4">
      <div role="tablist" aria-label="Product overview" className="flex flex-wrap justify-center gap-3">
        {TABS.map((x, k) => (
          <button key={x.n} role="tab" aria-selected={k === i} onClick={() => setI(k)}
            className={`rounded-pill border px-6 py-3 text-[16px] transition ${k === i ? "border-indigo bg-indigo text-white" : "border-white/30 text-white/90 hover:border-white/70"}`}>
            <span className="mr-3 text-xs opacity-70">{x.n}</span>{x.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="mx-auto mt-10 grid max-w-[1100px] items-center gap-10 overflow-hidden rounded-[28px] bg-indigo-50 p-8 text-navy md:grid-cols-2 md:p-14" key={t.n}>
        <div className="rise">
          <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo text-white"><Icon n={t.icon} className="h-6 w-6" /></span>
          <h3 className="text-[30px] font-normal leading-tight md:text-[36px]">{t.title}</h3>
          <ul className="mt-6 space-y-3.5">
            {t.pts.map((p) => <li key={p} className="flex gap-3 text-[16px] leading-snug text-navy/75"><Icon n="check" className="mt-0.5 h-5 w-5 shrink-0 text-indigo" />{p}</li>)}
          </ul>
        </div>
        <div className="relative hidden h-[300px] md:block"><PillField className="absolute inset-0 h-full w-full" cols={7} rows={6} /></div>
      </div>
    </div>
  );
}
