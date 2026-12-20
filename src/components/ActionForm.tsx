"use client";
import { useEffect } from "react";
import { useKeepForm } from "./useForm";
import type { FormState } from "@/lib/auth-actions";
import { Msg } from "./AuthForm";

type Act = (s: FormState, fd: FormData) => Promise<FormState>;
export function ActionForm({ action, children, submit, className = "", reset = true, small = false }: { action: Act; children?: React.ReactNode; submit: string; className?: string; reset?: boolean; small?: boolean }) {
  const { state: s, run, pending, ref } = useKeepForm(action, {});
  useEffect(() => { if (s.ok && reset) ref.current?.reset(); }, [s, reset, ref]);
  return (
    <form ref={ref} action={run} className={className}>
      {children}
      <Msg s={s} />
      <button type="submit" disabled={pending} className={small ? "btn-sm bg-indigo text-white hover:bg-indigo-600 disabled:opacity-60" : "btn-sm mt-1 bg-indigo px-6 py-3 text-white hover:bg-indigo-600 disabled:opacity-60"}>{pending ? "Working…" : submit}</button>
    </form>
  );
}
