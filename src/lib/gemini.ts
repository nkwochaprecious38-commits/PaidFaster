import { z } from "zod";

export class AiError extends Error { constructor(public code: "not_configured" | "upstream" | "invalid", msg: string) { super(msg); } }
export const aiConfigured = () => !!process.env.GEMINI_API_KEY;

async function call(body: unknown): Promise<string> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new AiError("not_configured", "AI is not configured yet. Add GEMINI_API_KEY to enable it.");
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: "POST", headers: { "content-type": "application/json", "x-goog-api-key": key }, body: JSON.stringify(body), signal: AbortSignal.timeout(30_000),
  }).catch(() => { throw new AiError("upstream", "The AI service did not respond. Please try again."); });
  if (!res.ok) throw new AiError("upstream", `The AI service returned an error (${res.status}). Please try again.`);
  const j = await res.json();
  const text = j?.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text ?? "").join("") as string | undefined;
  if (!text) throw new AiError("invalid", "The AI service returned an empty answer. Please try again.");
  return text;
}

export async function geminiText(system: string, prompt: string): Promise<string> {
  return call({ systemInstruction: { parts: [{ text: system }] }, contents: [{ role: "user", parts: [{ text: prompt }] }], generationConfig: { temperature: 0.3, maxOutputTokens: 900 } });
}

export async function geminiJSON<T>(system: string, prompt: string, schema: z.ZodType<T>, responseSchema: object): Promise<T> {
  const text = await call({ systemInstruction: { parts: [{ text: system }] }, contents: [{ role: "user", parts: [{ text: prompt }] }], generationConfig: { temperature: 0.4, responseMimeType: "application/json", responseSchema } });
  try { return schema.parse(JSON.parse(text)); } catch { throw new AiError("invalid", "The AI answer was not in the expected format. Please try again."); }
}

export const ReminderSchema = z.object({ subject: z.string().min(3).max(150), body: z.string().min(20).max(2500) });
export const REMINDER_RESPONSE = { type: "OBJECT", properties: { subject: { type: "STRING" }, body: { type: "STRING" } }, required: ["subject", "body"] };

export function tone(days: number) { return days <= 7 ? "friendly and light, assuming it was simply missed" : days <= 30 ? "polite but clear that payment is now overdue and requested promptly" : days <= 60 ? "firm and professional, asking for payment or a payment date within 5 business days" : "formal final notice, stating that the account needs immediate attention, while staying respectful"; }
