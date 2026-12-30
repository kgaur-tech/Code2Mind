import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { DEVELOPMENT_SESSION_COOKIE } from "@/lib/auth/constants";

export async function middleware(request: NextRequest) {
  const protectedPath = request.nextUrl.pathname.startsWith("/dashboard") || request.nextUrl.pathname.startsWith("/topics") || request.nextUrl.pathname.startsWith("/concepts") || request.nextUrl.pathname.startsWith("/visualization") || request.nextUrl.pathname.startsWith("/settings");
  const developmentAuthEnabled = process.env.NODE_ENV === "development" && process.env.CODE2MIND_DEV_AUTH === "true";
  if (developmentAuthEnabled && protectedPath && request.cookies.has(DEVELOPMENT_SESSION_COOKIE)) {
    return NextResponse.next();
  }
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return NextResponse.next();
  let response = NextResponse.next({ request });
  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (cookiesToSet) => {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });
  const { data: { user } } = await supabase.auth.getUser();
  if (!user && protectedPath) {
    const destination = request.nextUrl.clone(); destination.pathname = "/login"; destination.search = "";
    return NextResponse.redirect(destination);
  }
  if (user && (request.nextUrl.pathname === "/login" || request.nextUrl.pathname === "/register")) {
    const destination = request.nextUrl.clone(); destination.pathname = "/dashboard"; destination.search = "";
    return NextResponse.redirect(destination);
  }
  return response;
}

export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"] };
