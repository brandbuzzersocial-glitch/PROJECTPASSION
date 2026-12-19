import type { Article, Author, Category, Tag } from "./types";

/**
 * The single seam between the UI and the data source.
 *
 * Services (article-service.ts etc.) depend only on this interface. Today it is
 * backed by local mock data; setting CONTENT_SOURCE=supabase (with Supabase env
 * vars present) swaps in the Supabase implementation with no UI changes.
 *
 * Repositories return raw records. Publication rules (status, publish date) are
 * applied in the service layer *and* enforced by Row Level Security in Supabase.
 */
export interface ContentRepository {
  listArticles(): Promise<Article[]>;
  listCategories(): Promise<Category[]>;
  listAuthors(): Promise<Author[]>;
  listTags(): Promise<Tag[]>;
}

export async function getRepository(): Promise<ContentRepository> {
  const wantsSupabase = process.env.CONTENT_SOURCE === "supabase";
  const hasCredentials = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

  if (wantsSupabase && hasCredentials) {
    const { supabaseRepository } = await import("./supabase-repository");
    return supabaseRepository;
  }
  if (wantsSupabase && !hasCredentials) {
    console.warn("[content] CONTENT_SOURCE=supabase but Supabase env vars are missing — falling back to mock data.");
  }
  const { mockRepository } = await import("./mock-repository");
  return mockRepository;
}
