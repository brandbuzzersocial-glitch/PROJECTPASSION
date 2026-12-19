/**
 * Used by generateStaticParams when a collection is empty at build time
 * (e.g. a fresh Supabase project). Pages treat it as not found.
 */
export const PLACEHOLDER_PARAM = "__placeholder__";

/** Parses a /page/N segment. Returns null for anything that isn't a whole number ≥ 2. */
export function parsePageParam(value: string): number | null {
  if (!/^\d+$/.test(value)) return null;
  const n = Number(value);
  return n >= 2 && n <= 10_000 ? n : null;
}
