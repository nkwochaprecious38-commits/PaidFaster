import { Logo } from "@/components/Logo";
import { AppNav } from "@/components/AppNav";
import { Icon } from "@/components/Icon";
import { getCtx } from "@/lib/ctx";
import { signOut } from "@/lib/auth-actions";
import Link from "next/link";

export const dynamic = "force-dynamic";
export const metadata = { robots: { index: false } };

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const { sb, user, profile, plan } = await getCtx();
  const { count } = await sb.from("pf_notifications").select("id", { count: "exact", head: true }).eq("read", false);
  const name = profile?.full_name || user.email || "Account";
  return (
    <div className="min-h-screen bg-indigo-50 lg:grid lg:grid-cols-[250px_1fr]">
      <aside className="bg-navy px-3 py-4 text-white lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:px-4 lg:py-6">
        <div className="mb-3 flex items-center justify-between px-1 lg:mb-8"><Logo dark size={40} />
          <form action={signOut} className="lg:hidden"><button className="rounded-lg p-2 text-white/70" aria-label="Sign out"><Icon n="logout" /></button></form></div>
        <div className="lg:flex lg:flex-1 lg:flex-col"><AppNav unread={count ?? 0} /></div>
        <div className="mt-4 hidden border-t border-white/10 pt-4 lg:block">
          <p className="truncate text-[14px]">{name}</p>
          <Link href="/billing" className="mt-0.5 inline-block text-[13px] text-white/55 hover:text-white">{plan.name} plan</Link>
          <form action={signOut}><button className="mt-3 flex items-center gap-2 text-[14px] text-white/70 hover:text-white"><Icon n="logout" className="h-4 w-4" />Sign out</button></form>
        </div>
      </aside>
      <main className="min-w-0 px-4 py-8 md:px-10 md:py-10">{children}</main>
    </div>
  );
}
