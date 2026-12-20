import Link from "next/link";
import { AuthForm } from "@/components/AuthForm";
export const metadata = { title: "Choose a new password" };
export default async function Page({ searchParams }: { searchParams: Promise<{ next?: string; plan?: string; error?: string }> }) {
  const sp = await searchParams;
  const next = sp.next ?? (sp.plan ? `/billing?plan=${encodeURIComponent(sp.plan)}` : undefined);
  return (<>
    <h1 className="display text-[38px]">Choose a new password</h1><p className="mb-8 mt-2 text-[16px] text-navy/60">Use at least 8 characters.</p>
    {sp.error === "link" && <p role="alert" className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-[14px] text-red-700">That link is invalid or has expired.</p>}
    <AuthForm mode="resetPassword" next={next} />
    
  </>);
}
