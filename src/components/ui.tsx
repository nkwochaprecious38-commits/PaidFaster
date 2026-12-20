import Link from "next/link";
export const PageHead = ({ title, sub, action }: { title: string; sub?: string; action?: React.ReactNode }) => (
  <div className="mb-8 flex flex-wrap items-end justify-between gap-4"><div><h1 className="text-[30px] font-normal tracking-tight md:text-[36px]">{title}</h1>{sub && <p className="mt-1 text-[15px] text-navy/60">{sub}</p>}</div>{action}</div>
);
export const Card = ({ title, children, className = "", right }: { title?: string; children: React.ReactNode; className?: string; right?: React.ReactNode }) => (
  <section className={`card p-5 md:p-6 ${className}`}>{(title || right) && <div className="mb-4 flex items-center justify-between"><h2 className="text-[17px] font-medium">{title}</h2>{right}</div>}{children}</section>
);
export const Stat = ({ label, value, hint, tone }: { label: string; value: string; hint?: string; tone?: "bad" | "good" }) => (
  <div className="card p-5"><p className="text-[13px] text-navy/55">{label}</p><p className={`mt-2 text-[30px] leading-none tracking-tight ${tone === "bad" ? "text-red-600" : tone === "good" ? "text-emerald-600" : ""}`}>{value}</p>{hint && <p className="mt-2 text-[12.5px] text-navy/50">{hint}</p>}</div>
);
export const Empty = ({ title, body, href, cta }: { title: string; body: string; href?: string; cta?: string }) => (
  <div className="rounded-2xl border border-dashed border-navy/15 px-6 py-12 text-center"><p className="text-[18px] font-medium">{title}</p><p className="mx-auto mt-1.5 max-w-[420px] text-[15px] text-navy/60">{body}</p>{href && <Link href={href} className="btn-sm mt-5 bg-indigo px-6 py-3 text-white hover:bg-indigo-600">{cta}</Link>}</div>
);
export const Badge = ({ children, tone = "gray" }: { children: React.ReactNode; tone?: "gray" | "red" | "green" | "amber" | "indigo" }) => (
  <span className={`inline-block whitespace-nowrap rounded-pill px-2.5 py-0.5 text-xs font-medium ${{ gray: "bg-navy/8 text-navy/70", red: "bg-red-100 text-red-700", green: "bg-emerald-100 text-emerald-700", amber: "bg-amber-100 text-amber-800", indigo: "bg-indigo-100 text-indigo" }[tone]}`} style={tone === "gray" ? { background: "rgba(17,27,42,.07)" } : undefined}>{children}</span>
);
export const Table = ({ head, children }: { head: string[]; children: React.ReactNode }) => (
  <div className="overflow-x-auto"><table className="w-full min-w-[380px] text-left text-[14.5px]"><thead><tr className="border-b border-navy/10 text-[12.5px] uppercase tracking-wide text-navy/45">{head.map((h) => <th key={h} className="px-3 py-2.5 font-medium first:pl-0 last:pr-0">{h}</th>)}</tr></thead><tbody className="divide-y divide-navy/5 [&_td]:px-3 [&_td]:py-3 [&_td:first-child]:pl-0 [&_td:last-child]:pr-0">{children}</tbody></table></div>
);
export const Bar = ({ pct, tone = "indigo" }: { pct: number; tone?: "indigo" | "red" | "amber" }) => (
  <div className="h-2.5 w-full overflow-hidden rounded-full bg-indigo-100"><div className={`h-full rounded-full ${tone === "red" ? "bg-red-500" : tone === "amber" ? "bg-amber-500" : "bg-indigo"}`} style={{ width: `${Math.min(100, Math.max(pct, pct > 0 ? 2 : 0))}%` }} /></div>
);
