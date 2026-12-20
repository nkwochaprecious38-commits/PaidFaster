import Link from "next/link";
import { AuthForm } from "@/components/AuthForm";
export const metadata = { title: "Get started" };
export default async function Page({ searchParams }: { searchParams: Promise<{ next?: string; plan?: string; error?: string }> }) {
  const sp = await searchParams;
  const next = sp.next ?? (sp.plan ? `/billing?plan=${encodeURIComponent(sp.plan)}` : undefined);
  return (<>
    <h1 className="display text-[38px]">Get started</h1><p className="mb-8 mt-2 text-[16px] text-navy/60">Create your free account. No credit card needed.</p>
    {sp.error === "link" && <p role="alert" className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-[14px] text-red-700">That link is invalid or has expired.</p>}
    <AuthForm mode="signUp" next={next} />
    <p className="mt-8 text-center text-[15px] text-navy/65">Already have an account? <Link href={next ? `/login?next=${encodeURIComponent(next)}` : "/login"} className="text-indigo hover:underline">Sign in</Link></p>
  </>);
}
