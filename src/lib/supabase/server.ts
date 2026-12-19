import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

/**
 * Phase 2: request-scoped client for authenticated work (admin dashboard,
 * server actions). Reads the user's session from cookies, so it must NOT be
 * used inside "use cache" functions — call it in request-time code only.
 *
 * Never import the service-role key into this file or any client bundle.
 */
export async function createSupabaseServerClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) throw new Error("Supabase is not configured.");

  const cookieStore = await cookies();
  return createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
        } catch {
          // Called from a Server Component: cookies are read-only there. Session
          // refresh is handled by proxy.ts once auth is enabled.
        }
      },
    },
  });
}
