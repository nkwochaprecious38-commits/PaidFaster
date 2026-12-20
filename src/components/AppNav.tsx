"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "./Icon";
const ITEMS = [["/dashboard", "Home", "home"], ["/customers", "Customers", "users"], ["/invoices", "Invoices", "file"], ["/payments", "Payments", "card"], ["/collections", "Collections", "mail"], ["/insights", "Insights", "spark"], ["/analytics", "Analytics", "chart"]] as const;
export function AppNav({ unread }: { unread: number }) {
  const path = usePathname();
  const on = (h: string) => path === h || path.startsWith(h + "/");
  const cls = (h: string) => `flex items-center gap-3 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-[15px] transition ${on(h) ? "bg-white/10 text-white" : "text-white/65 hover:bg-white/5 hover:text-white"}`;
  return (
    <nav aria-label="App" className="flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible">
      {ITEMS.map(([h, t, i]) => <Link key={h} href={h} className={cls(h)} aria-current={on(h) ? "page" : undefined}><Icon n={i} className="h-[18px] w-[18px]" />{t}</Link>)}
      <div className="hidden lg:block lg:flex-1" />
      <Link href="/notifications" className={cls("/notifications")}><Icon n="bell" className="h-[18px] w-[18px]" />Notifications{unread > 0 && <span className="ml-auto rounded-full bg-indigo px-2 py-0.5 text-xs text-white">{unread}</span>}</Link>
      <Link href="/billing" className={cls("/billing")}><Icon n="dollar" className="h-[18px] w-[18px]" />Billing</Link>
      <Link href="/settings" className={cls("/settings")}><Icon n="gear" className="h-[18px] w-[18px]" />Settings</Link>
    </nav>
  );
}
