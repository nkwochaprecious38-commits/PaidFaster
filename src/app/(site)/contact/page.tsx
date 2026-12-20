import { SiteShell } from "@/components/SiteShell";
import { ContactForm } from "@/components/AuthForm";
export const metadata = { title: "Contact us", description: "Talk to the PaidFaster team." };
export default function Page() {
  return (
    <SiteShell><section className="py-20 md:py-28"><div className="container-x grid gap-14 lg:grid-cols-2">
      <div><span className="chip bg-white">Contact</span><h1 className="display mt-8 text-[44px] sm:text-[60px]">Let&apos;s talk about <span className="text-indigo">getting you paid.</span></h1>
        <p className="mt-6 max-w-[460px] text-[18px] text-navy/70">Questions about plans, integrations or how PaidFaster fits your process? Send a note and we will reply by email.</p></div>
      <div className="card p-8 md:p-10"><ContactForm /></div></div></section></SiteShell>
  );
}
