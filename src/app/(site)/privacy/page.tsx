import { SiteShell } from "@/components/SiteShell";
export const metadata = { title: "Privacy policy" };
export default function Page() {
  return (<SiteShell><section className="py-20"><div className="container-x max-w-[780px]"><h1 className="display text-[44px]">Privacy policy</h1>
    <p className="mt-3 rounded-xl bg-indigo-50 p-4 text-[14px] text-navy/70">Draft for launch: have this text reviewed by qualified legal counsel before relying on it.</p>
    <div className="mt-8 space-y-5 text-[16px] leading-relaxed text-navy/75"><p>This policy explains what PaidFaster collects and why.</p>
    <p><b>What we collect.</b> Your account details (name, email, company) and the customer, invoice and payment records you enter or import.</p>
    <p><b>How we use it.</b> To operate the service: authentication, analytics, payment matching and AI-assisted drafting. We do not sell your data.</p>
    <p><b>AI processing.</b> When you use an AI feature, the minimum relevant data (for example an invoice number, amount and customer name) is sent to our AI provider to generate the response.</p>
    <p><b>Payments.</b> Card details are handled by Stripe and are never stored by PaidFaster.</p>
    <p><b>Security.</b> Data is isolated per account using row-level security and encrypted in transit.</p>
    <p><b>Your rights.</b> You can export or request deletion of your data by contacting us.</p></div></div></section></SiteShell>);
}
