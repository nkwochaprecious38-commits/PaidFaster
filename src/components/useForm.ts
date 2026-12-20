"use client";
import { useActionState, useEffect, useRef } from "react";
import type { FormState } from "@/lib/auth-actions";

type Act = (s: FormState, fd: FormData) => Promise<FormState>;
const SECRET = new Set(["password", "confirm"]);

/**
 * useActionState that keeps what the user typed when the server returns an error.
 * (React 19 resets uncontrolled fields after every action, which would wipe a form on a validation error.)
 * Passwords and files are never restored.
 */
export function useKeepForm(action: Act, initial: FormState = {}) {
  const sent = useRef<Record<string, string>>({});
  const wrapped: Act = async (prev, fd) => {
    sent.current = Object.fromEntries([...fd.entries()].filter(([k, v]) => typeof v === "string" && !SECRET.has(k) && k !== "next") as [string, string][]);
    return action(prev, fd);
  };
  const [state, run, pending] = useActionState<FormState, FormData>(wrapped, initial);
  const ref = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (!state.error || !ref.current) return;
    for (const [k, v] of Object.entries(sent.current)) {
      const el = ref.current.elements.namedItem(k) as unknown as HTMLInputElement | null;
      if (el && "value" in el && el.type !== "password" && el.type !== "file") el.value = v;
    }
  }, [state]);
  return { state, run, pending, ref };
}
