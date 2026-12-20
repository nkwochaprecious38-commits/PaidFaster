import Link from "next/link";
import { AuthForm } from "@/components/AuthForm";
export const metadata = { title: "Sign in" };
export default async function Page({ searchParams }: { searchParams: Promise<{ next?: string; plan?: string; error?: string }> }) {
  const sp = await searchParams;
  const next = sp.next ?? (sp.plan ? `/billing?plan=${encodeURIComponent(sp.plan)}` : undefined);
  return (<>
    <h1 className="display text-[38px]">Sign in</h1><p className="mb-8 mt-2 text-[16px] text-navy/60">Welcome back. Pick up where your receivables left off.</p>
    {sp.error === "link" && <p role="alert" className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-[14px] text-red-700">That link is invalid or has expired.</p>}
    <AuthForm mode="signIn" next={next} />
    <p className="mt-8 text-center text-[15px] text-navy/65">New to PaidFaster? <Link href={next ? `/signup?next=${encodeURIComponent(next)}` : "/signup"} className="text-indigo hover:underline">Get started free</Link></p>
  </>);
}
