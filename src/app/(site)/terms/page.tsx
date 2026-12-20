import { SiteShell } from "@/components/SiteShell";
export const metadata = { title: "Terms & Conditions" };
export default function Page() {
  return (<SiteShell><section className="py-20"><div className="container-x max-w-[780px]"><h1 className="display text-[44px]">Terms & Conditions</h1>
    <p className="mt-3 rounded-xl bg-indigo-50 p-4 text-[14px] text-navy/70">Draft for launch: have this text reviewed by qualified legal counsel before relying on it.</p>
    <div className="mt-8 space-y-5 text-[16px] leading-relaxed text-navy/75"><p>By creating an account or using PaidFaster you agree to these terms. PaidFaster provides software for tracking customers, invoices and payments and for drafting collection communications.</p>
    <p><b>Your data.</b> You own the data you upload. You are responsible for its accuracy and for having the right to process it.</p>
    <p><b>Plans and billing.</b> Paid plans are billed monthly through Stripe. Access to a paid plan is activated after payment is confirmed. You may cancel at any time; cancellation takes effect at the end of the paid period.</p>
    <p><b>AI features.</b> AI-generated drafts are suggestions. You are responsible for reviewing any message before sending it to a customer.</p>
    <p><b>Acceptable use.</b> You will not misuse the service, attempt to access other accounts, or use it for unlawful collection practices.</p>
    <p><b>Liability.</b> The service is provided as is, to the maximum extent permitted by law.</p>
    <p>Questions? Visit the contact page.</p></div></div></section></SiteShell>);
}
