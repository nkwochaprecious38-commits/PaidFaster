import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

const PROTECTED = ["/dashboard", "/customers", "/invoices", "/payments", "/collections", "/insights", "/analytics", "/notifications", "/settings", "/billing"];
const AUTH_PAGES = ["/login", "/signup", "/forgot-password"];

export async function middleware(req: NextRequest) {
  let res = NextResponse.next({ request: req });
  const supabase = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll: (list) => {
        list.forEach(({ name, value }) => req.cookies.set(name, value));
        res = NextResponse.next({ request: req });
        list.forEach(({ name, value, options }) => res.cookies.set(name, value, options));
      },
    },
  });
  const { data: { user } } = await supabase.auth.getUser();
  const p = req.nextUrl.pathname;
  if (!user && PROTECTED.some((x) => p === x || p.startsWith(x + "/"))) {
    const url = req.nextUrl.clone(); url.pathname = "/login"; url.search = `?next=${encodeURIComponent(p)}`;
    return NextResponse.redirect(url);
  }
  if (user && AUTH_PAGES.includes(p)) {
    const url = req.nextUrl.clone(); url.pathname = "/dashboard"; url.search = "";
    return NextResponse.redirect(url);
  }
  return res;
}
export const config = { matcher: ["/((?!_next/static|_next/image|api/stripe|favicon|logo|.*\\.(?:png|jpg|svg|ico|webp|csv|txt|xml)$).*)"] };
