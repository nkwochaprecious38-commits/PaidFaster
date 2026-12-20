"use client";
import { useKeepForm } from "./useForm";
import Link from "next/link";
import { signIn, signUp, forgotPassword, resetPassword, sendContact, type FormState } from "@/lib/auth-actions";

const ACTIONS = { signIn, signUp, forgotPassword, resetPassword, sendContact };
export function Submit({ pending, children }: { pending: boolean; children: React.ReactNode }) {
  return <button type="submit" disabled={pending} className="btn btn-primary mt-2 w-full">{pending ? "Please wait…" : children}</button>;
}
export function Msg({ s }: { s: FormState }) {
  if (s.error) return <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-[14px] text-red-700">{s.error}</p>;
  if (s.ok) return <p role="status" className="rounded-xl bg-emerald-50 px-4 py-3 text-[14px] text-emerald-800">{s.ok}</p>;
  return null;
}
export function Field({ name, label, type = "text", ...r }: { name: string; label: string; type?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return <div><label htmlFor={name} className="label">{label}</label><input id={name} name={name} type={type} className="field" {...r} /></div>;
}

export function AuthForm({ mode, next }: { mode: "signIn" | "signUp" | "forgotPassword" | "resetPassword"; next?: string }) {
  const { state: s, run: action, pending, ref } = useKeepForm(ACTIONS[mode], {});
  return (
    <form ref={ref} action={action} className="space-y-4" noValidate>
      {next && <input type="hidden" name="next" value={next} />}
      {mode === "signUp" && (<><Field name="full_name" label="Full name" autoComplete="name" required /><Field name="company" label="Company" autoComplete="organization" /></>)}
      {mode !== "resetPassword" && <Field name="email" label="Work email" type="email" autoComplete="email" required />}
      {mode !== "forgotPassword" && <Field name="password" label={mode === "resetPassword" ? "New password" : "Password"} type="password" autoComplete={mode === "signIn" ? "current-password" : "new-password"} required minLength={mode === "signIn" ? 1 : 8} />}
      {mode === "resetPassword" && <Field name="confirm" label="Confirm new password" type="password" autoComplete="new-password" required />}
      {mode === "signIn" && <div className="text-right"><Link href="/forgot-password" className="text-[14px] text-indigo hover:underline">Forgot password?</Link></div>}
      <Msg s={s} />
      <Submit pending={pending}>{{ signIn: "Sign in", signUp: "Create account", forgotPassword: "Send reset link", resetPassword: "Update password" }[mode]}</Submit>
    </form>
  );
}

export function ContactForm() {
  const { state: s, run: action, pending, ref } = useKeepForm(sendContact, {});
  return (
    <form ref={ref} action={action} className="space-y-4" noValidate>
      <Field name="name" label="Name" required autoComplete="name" /><Field name="email" label="Email" type="email" required autoComplete="email" />
      <div><label htmlFor="message" className="label">How can we help?</label><textarea id="message" name="message" rows={5} required className="field" /></div>
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <Msg s={s} /><Submit pending={pending}>Send message</Submit>
    </form>
  );
}
