import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { appointments, events, issues, jobs, openings, suppliers } from "./data";
import type { HospitalityEvent } from "./types";

/*
 * Service layer for Variation 2 features. Pages call only these functions, so
 * swapping the sample data for Supabase queries later needs no UI changes.
 */

export async function getOpenings() {
  return openings;
}

export async function getAppointments(limit?: number) {
  const sorted = [...appointments].sort((a, b) => b.announced_at.localeCompare(a.announced_at));
  return limit ? sorted.slice(0, limit) : sorted;
}

export async function getSuppliers() {
  return [...suppliers].sort((a, b) => a.name.localeCompare(b.name));
}

export async function getFeaturedSuppliers(limit = 3) {
  return suppliers.filter((s) => s.is_featured).slice(0, limit);
}

/** Splits events into upcoming and past at the time of rendering (cached for an hour). */
export async function getEvents(): Promise<{ upcoming: HospitalityEvent[]; past: HospitalityEvent[] }> {
  "use cache";
  cacheLife("hours");
  cacheTag("events");
  const now = Date.now();
  const upcoming = events
    .filter((e) => new Date(e.ends_at).getTime() >= now)
    .sort((a, b) => a.starts_at.localeCompare(b.starts_at));
  const past = events
    .filter((e) => new Date(e.ends_at).getTime() < now)
    .sort((a, b) => b.starts_at.localeCompare(a.starts_at));
  return { upcoming, past };
}

export async function getIssues() {
  return [...issues].sort((a, b) => b.published_at.localeCompare(a.published_at));
}

export async function getIssueBySlug(slug: string) {
  return issues.find((i) => i.slug === slug) ?? null;
}

export async function getJobs(limit?: number) {
  const sorted = [...jobs].sort((a, b) => b.posted_at.localeCompare(a.posted_at));
  return limit ? sorted.slice(0, limit) : sorted;
}
