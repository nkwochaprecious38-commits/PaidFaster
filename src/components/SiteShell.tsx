import { Header } from "./Header";
import { Footer } from "./Footer";
import { supabaseServer } from "@/lib/supabase/server";

export async function SiteShell({ children, tone = "light" }: { children: React.ReactNode; tone?: "dark" | "light" }) {
  let signedIn = false;
  try { const { data } = await (await supabaseServer()).auth.getUser(); signedIn = !!data.user; } catch {}
  return (<><Header tone={tone} signedIn={signedIn} /><main>{children}</main><Footer /></>);
}
