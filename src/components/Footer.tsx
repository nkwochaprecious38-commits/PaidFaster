import Link from "next/link";
import { Logo } from "./Logo";
import { FOOTER } from "@/lib/nav";

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="container-x grid gap-12 py-20 lg:grid-cols-[360px_1fr]">
        <div>
          <Logo dark size={84} />
          <div className="mt-8 rounded-2xl bg-navy-800 p-6">
            <p className="text-[17px] leading-snug">The accounts receivable platform for getting paid on time, built around your customer relationships.</p>
            <Link href="/signup" className="btn-sm mt-6 bg-indigo text-white hover:bg-indigo-600">Get started free</Link>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
          {Object.entries(FOOTER).map(([h, items]) => (
            <div key={h}>
              <p className="mb-5 text-sm text-white/50">{h}</p>
              <ul className="space-y-3.5">
                {items.map((i) => <li key={i.href}><Link href={i.href} className="text-[15px] leading-snug text-white/90 transition hover:text-indigo-400">{i.title}</Link></li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="container-x flex flex-col items-start justify-between gap-4 border-t border-white/10 py-8 text-sm text-white/70 md:flex-row">
        <p>© {new Date().getFullYear()} PaidFaster. All rights reserved.</p>
        <div className="flex gap-6">
          <Link href="/terms" className="hover:text-white">Terms &amp; Conditions</Link>
          <Link href="/privacy" className="hover:text-white">Privacy policy</Link>
          <Link href="/security" className="hover:text-white">Security</Link>
        </div>
      </div>
    </footer>
  );
}
