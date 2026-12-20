"use client";
import { useActionState } from "react";
import { askInsights } from "@/lib/app-actions";
import { Msg } from "./AuthForm";

const SUGGESTIONS = ["Which customers should I call first this week?", "Why might my DSO be high?", "Summarise my receivables risk in three bullets."];
export function InsightsForm() {
  const [s, run, pending] = useActionState(askInsights, {});
  return (
    <form action={run} className="space-y-4">
      <textarea name="question" rows={3} required placeholder="Ask about your receivables…" className="field" />
      <div className="flex flex-wrap gap-2">{SUGGESTIONS.map((q) => <button type="button" key={q} onClick={(e) => { const f = (e.target as HTMLElement).closest("form")!; (f.elements.namedItem("question") as HTMLTextAreaElement).value = q; }} className="rounded-pill bg-indigo-100 px-3.5 py-1.5 text-[13px] text-indigo hover:bg-indigo-100/70">{q}</button>)}</div>
      <button disabled={pending} className="btn-sm bg-indigo px-6 py-3 text-white hover:bg-indigo-600 disabled:opacity-60">{pending ? "Thinking…" : "Ask Insights Agent"}</button>
      <Msg s={s.error ? { error: s.error } : {}} />
      {s.answer && <div className="rounded-2xl bg-indigo-50 p-5"><p className="mb-2 text-[12.5px] uppercase tracking-wide text-indigo">Insights Agent</p><div className="whitespace-pre-wrap text-[15.5px] leading-relaxed">{s.answer}</div></div>}
    </form>
  );
}
