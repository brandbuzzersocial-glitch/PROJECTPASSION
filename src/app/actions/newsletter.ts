"use server";

import { validateNewsletter, type FieldErrors } from "@/lib/validation";
import { createPublicClient, isSupabaseConfigured } from "@/lib/supabase/public";

export type NewsletterState =
  | { status: "idle" }
  | { status: "invalid"; errors: FieldErrors<"name" | "email" | "consent"> }
  | { status: "demo"; email: string }
  | { status: "success"; email: string }
  | { status: "error"; message: string };

/**
 * Newsletter sign-up.
 * - Without Supabase: validates and returns "demo" — nothing is stored, and the UI says so.
 * - With Supabase: inserts into newsletter_subscribers. RLS allows anonymous INSERT
 *   only (no reads), so the anon key can never be used to list subscribers.
 */
export async function subscribeToNewsletter(_prev: NewsletterState, formData: FormData): Promise<NewsletterState> {
  // Honeypot: real people never fill this hidden field.
  if (String(formData.get("company") ?? "")) return { status: "demo", email: "" };

  const { errors, values } = validateNewsletter({
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    consent: formData.get("consent") === "on",
  });
  if (Object.keys(errors).length > 0) return { status: "invalid", errors };

  if (!isSupabaseConfigured()) return { status: "demo", email: values.email };

  try {
    const supabase = createPublicClient();
    const now = new Date().toISOString();
    const { error } = await supabase.from("newsletter_subscribers").insert({
      email: values.email,
      name: values.name || null,
      status: "pending",
      consent_given_at: now,
      source: String(formData.get("source") ?? "website").slice(0, 50),
    });
    // 23505 = unique violation: already subscribed. Don't reveal that to the visitor.
    if (error && error.code !== "23505") throw error;
    return { status: "success", email: values.email };
  } catch (err) {
    console.error("[newsletter] subscribe failed", err);
    return { status: "error", message: "Something went wrong on our side. Please try again in a few minutes." };
  }
}
