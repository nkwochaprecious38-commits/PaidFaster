"use server";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { z } from "zod";
import { supabaseServer } from "@/lib/supabase/server";

export interface FormState { error?: string; ok?: string }
const email = z.string().trim().toLowerCase().email("Enter a valid email address");
const password = z.string().min(8, "Password must be at least 8 characters").max(72);
const safeNext = (n: FormDataEntryValue | null) => { const s = String(n ?? ""); return s.startsWith("/") && !s.startsWith("//") ? s : "/dashboard"; };

async function origin() {
  const h = await headers();
  return process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || `${h.get("x-forwarded-proto") ?? "https"}://${h.get("host")}`;
}

export async function signIn(_: FormState, fd: FormData): Promise<FormState> {
  const p = z.object({ email, password: z.string().min(1, "Enter your password") }).safeParse(Object.fromEntries(fd));
  if (!p.success) return { error: p.error.issues[0].message };
  const sb = await supabaseServer();
  const { error } = await sb.auth.signInWithPassword(p.data);
  if (error) return { error: error.message === "Email not confirmed" ? "Please confirm your email first. Check your inbox for the link." : "Incorrect email or password." };
  redirect(safeNext(fd.get("next")));
}

export async function signUp(_: FormState, fd: FormData): Promise<FormState> {
  const p = z.object({ full_name: z.string().trim().min(1, "Enter your name").max(100), company: z.string().trim().max(120).optional(), email, password }).safeParse(Object.fromEntries(fd));
  if (!p.success) return { error: p.error.issues[0].message };
  const sb = await supabaseServer();
  const { data, error } = await sb.auth.signUp({ email: p.data.email, password: p.data.password, options: { data: { full_name: p.data.full_name, company: p.data.company ?? "" }, emailRedirectTo: `${await origin()}/auth/callback?next=${encodeURIComponent(safeNext(fd.get("next")))}` } });
  if (error) return { error: error.message };
  if (data.session) redirect(safeNext(fd.get("next")));
  // No session => email confirmation is enabled on the project.
  return { ok: "Account created. Check your email to confirm your address, then sign in." };
}

export async function forgotPassword(_: FormState, fd: FormData): Promise<FormState> {
  const p = email.safeParse(fd.get("email"));
  if (!p.success) return { error: p.error.issues[0].message };
  const sb = await supabaseServer();
  const { error } = await sb.auth.resetPasswordForEmail(p.data, { redirectTo: `${await origin()}/auth/callback?next=/reset-password` });
  if (error) return { error: error.message };
  return { ok: "If an account exists for that email, a reset link is on its way." };
}

export async function resetPassword(_: FormState, fd: FormData): Promise<FormState> {
  const p = password.safeParse(fd.get("password"));
  if (!p.success) return { error: p.error.issues[0].message };
  if (fd.get("password") !== fd.get("confirm")) return { error: "Passwords do not match" };
  const sb = await supabaseServer();
  const { data } = await sb.auth.getUser();
  if (!data.user) return { error: "This reset link has expired. Request a new one." };
  const { error } = await sb.auth.updateUser({ password: p.data });
  if (error) return { error: error.message };
  redirect("/dashboard");
}

export async function signOut() {
  const sb = await supabaseServer();
  await sb.auth.signOut();
  redirect("/");
}

export async function sendContact(_: FormState, fd: FormData): Promise<FormState> {
  const p = z.object({ name: z.string().trim().min(1, "Enter your name").max(120), email, message: z.string().trim().min(5, "Tell us a little more").max(4000) }).safeParse(Object.fromEntries(fd));
  if (!p.success) return { error: p.error.issues[0].message };
  if (fd.get("website")) return { ok: "Thanks, we will be in touch." }; // honeypot
  const sb = await supabaseServer();
  const { error } = await sb.from("pf_contact_messages").insert(p.data);
  if (error) return { error: "We could not send your message right now. Please try again shortly." };
  return { ok: "Thanks, your message is in. We will reply by email." };
}
