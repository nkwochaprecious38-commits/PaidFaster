import Link from "next/link";
import { AuthForm } from "@/components/AuthForm";
export const metadata = { title: "Reset your password" };
export default async function Page({ searchParams }: { searchParams: Promise<{ next?: string; plan?: string; error?: string }> }) {
  const sp = await searchParams;
  const next = sp.next ?? (sp.plan ? `/billing?plan=${encodeURIComponent(sp.plan)}` : undefined);
  return (<>
    <h1 className="display text-[38px]">Reset your password</h1><p className="mb-8 mt-2 text-[16px] text-navy/60">We will email you a secure link.</p>
    {sp.error === "link" && <p role="alert" className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-[14px] text-red-700">That link is invalid or has expired.</p>}
    <AuthForm mode="forgotPassword" next={next} />
    <p className="mt-8 text-center text-[15px]"><Link href="/login" className="text-indigo hover:underline">Back to sign in</Link></p>
  </>);
}
