import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_PATH, adminReady, createSupabase, isAdminEmail } from "@/lib/supabase-admin";

/** Next.js 16 name for middleware. Runs only for the admin area; the public site skips it. */
export const config = { matcher: ["/admin-indrajit", "/admin-indrajit/:path*"] };

export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });

  if (adminReady) {
    const supabase = createSupabase({
      getAll: () => request.cookies.getAll(),
      setAll(changes) {
        changes.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        changes.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    });
    const { data } = await supabase.auth.getUser();

    if (data.user && !isAdminEmail(data.user.email)) {
      response = NextResponse.redirect(new URL(ADMIN_PATH, request.url), 303);
      for (const { name } of request.cookies.getAll()) {
        if (name.startsWith("sb-")) response.cookies.set(name, "", { path: ADMIN_PATH, maxAge: 0 });
      }
    }
  }

  response.headers.set("Cache-Control", "private, no-store");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-Content-Type-Options", "nosniff");
  // Password reset links carry a one-time code in the address.
  response.headers.set("Referrer-Policy", "same-origin");
  return response;
}
