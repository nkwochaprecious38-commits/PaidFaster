import Link from "next/link";
import { SiteShell } from "./SiteShell";
import { PillField, Halftone, Burst } from "./Decor";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import type { PageDef } from "@/lib/pages";

export function FeaturePage({ d }: { d: PageDef }) {
  return (
    <SiteShell>
      <section className="dots-light relative overflow-hidden pb-24 pt-20 md:pt-28" style={{ backgroundImage: "radial-gradient(circle, rgba(110,109,240,.35) 1.5px, transparent 1.6px)", backgroundSize: "34px 34px" }}>
        <div className="container-x grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div className="rise">
            <span className="chip bg-white">{d.badge}</span>
            <h1 className="display mt-8 text-[40px] sm:text-[52px] lg:text-[60px]">{d.title[0]} <span className="text-indigo">{d.title[1]}</span> {d.title[2]}</h1>
            <p className="mt-8 max-w-[520px] text-[19px] leading-relaxed text-navy/70">{d.sub}</p>
            <div className="mt-10 flex max-w-[270px] flex-col gap-4"><Link href="/signup" className="btn btn-primary">Get started</Link><Link href="/login" className="btn btn-dark">Sign in</Link></div>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-[520px]"><PillField className="floaty absolute inset-0 h-full w-full" cols={8} rows={8} /></div>
        </div>
      </section>

      <section className="bg-indigo py-14 text-center text-white">
        <p className="container-x text-[26px] md:text-[32px]">Built on Stripe, Supabase and Google Gemini</p>
        <Link href="/security" className="mx-auto mt-8 inline-flex items-center gap-4 rounded-pill bg-navy py-2 pl-6 pr-2 text-[15px]">How we protect your data <span className="rounded-pill bg-white px-5 py-2 text-navy">Explore</span></Link>
      </section>

      <section className="bg-white py-24">
        <div className="container-x text-center">
          <span className="chip bg-indigo text-white">The challenge</span>
          <h2 className="display mx-auto mt-6 max-w-[760px] text-[32px] md:text-[42px]">{d.challengeTitle}</h2>
          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {d.challenge.map((c) => (
              <div key={c.t}><span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo"><Icon n={c.icon} className="h-7 w-7" /></span>
                <h3 className="mt-6 text-[19px] font-medium">{c.t}</h3><p className="mx-auto mt-3 max-w-[340px] text-[16px] leading-relaxed text-navy/65">{c.d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-indigo-100 py-20">
        <Halftone className="absolute -right-20 top-0 h-full w-[55%] opacity-80" />
        <div className="container-x relative">
          <h2 className="display text-[56px] text-indigo sm:text-[80px]">The solution</h2>
          <div className="mt-2 flex items-center gap-2 text-[17px]">By <Logo size={36} /></div>
          <h3 className="mt-14 max-w-[520px] text-[30px] font-normal leading-tight md:text-[36px]">{d.solutionTitle}</h3>
          <p className="mt-4 max-w-[460px] text-[17px] text-navy/70">{d.solutionSub}</p>
          <div className="mt-14 flex flex-wrap gap-3">
            {d.chips.map(([a, b]) => <div key={b} className="flex items-center gap-4 rounded-pill bg-white py-2 pl-2 pr-7"><span className="rounded-pill bg-indigo px-6 py-3 text-[26px] text-white">{a}</span><span className="max-w-[140px] text-[14px] leading-tight text-navy/70">{b}</span></div>)}
          </div>
        </div>
      </section>

      <section className="bg-indigo-50 py-24">
        <div className="container-x space-y-24">
          {d.rows.map((r, i) => (
            <div key={r.tag} className={`grid items-center gap-12 lg:grid-cols-2 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <div className="max-w-[540px]">
                <span className="chip bg-white">{r.tag}</span>
                <h3 className="mt-6 text-[26px] font-medium leading-snug md:text-[30px]">{r.title}</h3>
                <ul className="mt-6 list-disc space-y-2 pl-5 text-[16px] text-navy/70 marker:text-indigo">{r.pts.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
              <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden rounded-3xl bg-indigo-100/70">
                <Halftone className="absolute -right-8 top-0 h-[120%] w-[85%]" />
                <span className="relative flex h-24 w-24 items-center justify-center rounded-3xl bg-white text-indigo shadow-card"><Icon n={r.icon} className="h-11 w-11" /></span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy py-24 text-white">
        <Burst className="pointer-events-none absolute -right-40 -top-20 h-[140%] w-[70%] rotate-[40deg] opacity-30" rays={14} />
        <div className="container-x relative">
          <h2 className="display max-w-[640px] text-[44px] sm:text-[64px]">{d.ctaTitle}</h2>
          <div className="mt-10 flex max-w-[270px] flex-col gap-4"><Link href="/signup" className="btn btn-primary">Get started</Link><Link href="/pricing" className="btn btn-white">See pricing</Link></div>
        </div>
      </section>
    </SiteShell>
  );
}
