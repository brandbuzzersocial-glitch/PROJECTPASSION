"use client";

import { createBrowserClient } from "@supabase/ssr";

/**
 * Phase 2: browser client for interactive, user-scoped features (admin login,
 * bookmarks). Uses only the public anon key; all access is governed by RLS.
 */
export function createSupabaseBrowserClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) throw new Error("Supabase is not configured.");
  return createBrowserClient(url, anonKey);
}
