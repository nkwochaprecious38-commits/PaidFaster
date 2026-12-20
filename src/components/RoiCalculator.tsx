"use client";
import { useState } from "react";
import Link from "next/link";

// Transparent assumptions — shown to the user, not hidden.
export const ROI = { delayCut: 0.25, costOfCapital: 0.08, writeOffCut: 0.3, timeCut: 0.5, hourly: 45 };

export function roi(turnoverM: number, delay: number, writeOffPct: number, hours: number) {
  const rev = turnoverM * 1_000_000;
  const cashReleased = (rev / 365) * (delay * ROI.delayCut);
  const financing = cashReleased * ROI.costOfCapital;
  const writeOffs = rev * (writeOffPct / 100) * ROI.writeOffCut;
  const time = hours * 52 * ROI.timeCut * ROI.hourly;
  return { cashReleased, financing, writeOffs, time, total: financing + writeOffs + time };
}
const money = (n: number) => n >= 1e6 ? `$${(n / 1e6).toFixed(2)}M` : n >= 1e3 ? `$${Math.round(n / 1e3).toLocaleString()}K` : `$${Math.round(n)}`;

export function RoiCalculator() {
  const [t, setT] = useState(5), [d, setD] = useState(60), [w, setW] = useState(1), [h, setH] = useState(10);
  const r = roi(t, d, w, h);
  const Slider = ({ label, v, set, min, max, step = 1, unit }: { label: string; v: number; set: (n: number) => void; min: number; max: number; step?: number; unit: string }) => (
    <div className="border-b border-navy/10 py-5">
      <label className="flex items-center justify-between text-[16px]"><span>{label}</span><span className="font-medium text-indigo">{v}{unit}</span></label>
      <input type="range" aria-label={label} min={min} max={max} step={step} value={v} onChange={(e) => set(Number(e.target.value))} className="mt-4 w-full accent-[#3938dd]" />
    </div>
  );
  return (
    <div className="grid items-start gap-12 lg:grid-cols-2">
      <div>
        <span className="chip bg-white">ROI simulator</span>
        <h2 className="display mt-6 max-w-[420px] text-[38px] text-indigo md:text-[46px]">See how much you can unlock with PaidFaster</h2>
        <p className="mt-6 max-w-[420px] text-[17px] text-navy/70">Enter your numbers for an estimate of the cash and time you could recover each year.</p>
        <div className="mt-8">
          <Slider label="Annual invoiced revenue" v={t} set={setT} min={1} max={100} unit="M $" />
          <Slider label="Average payment delay" v={d} set={setD} min={5} max={120} unit=" days" />
          <Slider label="Write-offs (% of revenue)" v={w} set={setW} min={0} max={5} step={0.5} unit="%" />
          <Slider label="Hours per week on collections" v={h} set={setH} min={1} max={60} unit="h" />
        </div>
      </div>
      <div className="card p-8 md:p-10" aria-live="polite">
        <p className="text-[15px] text-navy/55">Your estimated annual value with PaidFaster</p>
        <p className="display mt-3 text-[72px] text-indigo md:text-[96px]">{money(r.total)}</p>
        <dl className="mt-8 divide-y divide-navy/10 text-[16px]">
          {[["Cash released from faster payment", money(r.cashReleased)], ["Financing cost saved", money(r.financing)], ["Write-offs avoided", money(r.writeOffs)], ["Team time recovered", money(r.time)]].map(([a, b]) => <div key={a} className="flex justify-between py-3"><dt className="text-navy/70">{a}</dt><dd className="font-medium">{b}</dd></div>)}
        </dl>
        <Link href="/signup" className="btn btn-primary mt-8 w-full">Get started</Link>
        <p className="mt-5 text-[13px] leading-relaxed text-navy/50">Estimate assuming payment delay falls {ROI.delayCut * 100}%, financing at {ROI.costOfCapital * 100}% a year, write-offs fall {ROI.writeOffCut * 100}%, collections time falls {ROI.timeCut * 100}% at ${ROI.hourly}/hour. Cash released is a one-off working-capital figure and is not included in the annual total. Illustrative only.</p>
      </div>
    </div>
  );
}
