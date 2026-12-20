import Link from "next/link";
import { Logo } from "@/components/Logo";
import { PillField } from "@/components/Decor";
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1fr_1.05fr]">
      <div className="flex flex-col px-6 py-8 md:px-16">
        <Logo size={46} />
        <div className="mx-auto flex w-full max-w-[420px] flex-1 flex-col justify-center py-12">{children}</div>
        <p className="text-[13px] text-navy/50"><Link href="/terms" className="hover:underline">Terms</Link> · <Link href="/privacy" className="hover:underline">Privacy</Link></p>
      </div>
      <div className="dots relative hidden overflow-hidden bg-navy lg:block">
        <PillField className="absolute inset-0 m-auto h-[90%] w-[90%]" cols={9} rows={9} />
        <p className="absolute bottom-14 left-14 max-w-[360px] text-[28px] leading-tight text-white">Better receivables start with <span className="text-indigo-400">better relationships.</span></p>
      </div>
    </div>
  );
}
