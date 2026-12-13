import "server-only";
import { createServerClient, type CookieMethodsServer } from "@supabase/ssr";
import { cookies } from "next/headers";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const ADMIN_PATH = "/admin-indrajit";
export const adminReady = Boolean(url && anonKey && process.env.ADMIN_EMAIL);

export const isAdminEmail = (email?: string) =>
  Boolean(email) && email!.toLowerCase() === process.env.ADMIN_EMAIL?.trim().toLowerCase();

/** Uses the signed-in user's own session, so row level security applies to every query. */
export function createSupabase(cookieMethods: CookieMethodsServer) {
  return createServerClient(url!, anonKey!, {
    cookies: cookieMethods,
    // Browser code never needs the session, and the public site never receives it.
    cookieOptions: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: ADMIN_PATH,
    },
  });
}

export async function getSupabase() {
  const store = await cookies();
  return createSupabase({
    getAll: () => store.getAll(),
    setAll(changes) {
      try {
        changes.forEach(({ name, value, options }) => store.set(name, value, options));
      } catch {
        // Pages cannot set cookies. proxy.ts has already refreshed the session for them.
      }
    },
  });
}

/** Supabase client for the verified admin, or null. getUser() checks the session with Supabase. */
export async function getAdmin() {
  if (!adminReady) return null;
  const supabase = await getSupabase();
  const { data } = await supabase.auth.getUser();
  return isAdminEmail(data.user?.email) ? supabase : null;
}
