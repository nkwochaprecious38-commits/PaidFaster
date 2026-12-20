"use client";
import Link from "next/link";
import { useState } from "react";
import { Logo } from "./Logo";
import { Icon } from "./Icon";
import { NAV } from "@/lib/nav";

function Drop({ label, children, wide }: { label: string; children: React.ReactNode; wide?: boolean }) {
  return (
    <div className="group relative">
      <button className="flex items-center gap-1.5 py-2 text-[15px] transition hover:opacity-70 focus-visible:opacity-70" aria-haspopup="true">
        {label}
        <svg width="9" height="6" viewBox="0 0 9 6" className="transition group-hover:rotate-180 group-focus-within:rotate-180"><path d="M0 0l4.5 6L9 0z" fill="currentColor" /></svg>
      </button>
      <div className={`invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 opacity-0 transition duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 ${wide ? "w-[560px]" : "w-[320px]"}`}>
        <div className="rounded-2xl bg-white p-3 text-navy shadow-[0_20px_60px_rgba(17,27,42,.25)]">{children}</div>
      </div>
    </div>
  );
}

export function Header({ tone = "light", signedIn = false }: { tone?: "dark" | "light"; signedIn?: boolean }) {
  const [open, setOpen] = useState(false);
  const dark = tone === "dark";
  const link = "text-[15px] transition hover:opacity-70";
  return (
    <header className={`${dark ? "absolute inset-x-0 top-4 z-40 text-white" : "sticky top-3 z-40 mx-3 rounded-2xl bg-indigo-100/95 text-navy shadow-sm backdrop-blur md:mx-4"}`}>
      <div className={`${dark ? "container-x" : "px-4 md:px-6"} flex h-[66px] items-center justify-between`}>
        <Logo dark={dark} size={dark ? 62 : 50} />
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          <Drop label="Products" wide>
            <div className="grid grid-cols-2 gap-1">
              {NAV.products.map((p) => (
                <Link key={p.href} href={p.href} className="rounded-xl p-3 transition hover:bg-indigo-50">
                  <span className="mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo"><Icon n={p.icon} /></span>
                  <span className="block text-[15px] font-medium">{p.title}</span>
                  <span className="mt-0.5 block text-[13px] leading-snug text-navy/60">{p.desc}</span>
                </Link>
              ))}
            </div>
          </Drop>
          <Link href="/paidfaster-intelligence" className={link}>PaidFaster Intelligence</Link>
          <Drop label="Solutions">
            {NAV.solutions.map((s) => <Link key={s.href} href={s.href} className="block rounded-xl px-4 py-2.5 text-[15px] transition hover:bg-indigo-50">{s.title}</Link>)}
          </Drop>
          <Link href="/integrations" className={link}>Integrations</Link>
          <Drop label="Resources">
            {NAV.resources.map((s) => <Link key={s.href} href={s.href} className="block rounded-xl px-4 py-2.5 text-[15px] transition hover:bg-indigo-50">{s.title}</Link>)}
          </Drop>
          <Link href="/pricing" className={link}>Pricing</Link>
        </nav>
        <div className="hidden items-center gap-5 lg:flex">
          {signedIn ? (
            <Link href="/dashboard" className="btn-sm bg-indigo text-white hover:bg-indigo-600">Open dashboard</Link>
          ) : (
            <>
              <Link href="/login" className={link}>Sign in</Link>
              <Link href="/signup" className="btn-sm bg-indigo text-white hover:bg-indigo-600">Get started</Link>
            </>
          )}
        </div>
        <button className="rounded-lg p-2 lg:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
          <Icon n={open ? "x" : "menu"} className="h-7 w-7" />
        </button>
      </div>
      {open && (
        <div className="max-h-[80vh] overflow-y-auto rounded-b-2xl bg-white px-5 pb-6 pt-2 text-navy lg:hidden">
          {[["Products", NAV.products], ["Solutions", NAV.solutions], ["Resources", NAV.resources]].map(([h, items]) => (
            <div key={h as string} className="border-b border-navy/10 py-3">
              <p className="mb-1 text-xs font-medium uppercase tracking-wider text-navy/45">{h as string}</p>
              {(items as { href: string; title: string }[]).map((i) => <Link key={i.href} href={i.href} onClick={() => setOpen(false)} className="block py-2 text-[17px]">{i.title}</Link>)}
            </div>
          ))}
          {[["/paidfaster-intelligence", "PaidFaster Intelligence"], ["/integrations", "Integrations"], ["/pricing", "Pricing"]].map(([h, t]) => <Link key={h} href={h} onClick={() => setOpen(false)} className="block border-b border-navy/10 py-3 text-[17px]">{t}</Link>)}
          <div className="mt-5 flex gap-3">
            {signedIn ? <Link href="/dashboard" className="btn-sm flex-1 bg-indigo py-3 text-white">Open dashboard</Link> : <>
              <Link href="/login" className="btn-sm flex-1 border border-navy/20 py-3">Sign in</Link>
              <Link href="/signup" className="btn-sm flex-1 bg-indigo py-3 text-white">Get started</Link></>}
          </div>
        </div>
      )}
    </header>
  );
}
