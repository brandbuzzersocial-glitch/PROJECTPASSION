import "server-only";
import type { ContentRepository } from "./repository";
import type { Article, Author, Category, Tag } from "./types";
import { createPublicClient } from "@/lib/supabase/public";

/**
 * Phase 2: Supabase-backed repository. Matches supabase/schema.sql.
 *
 * Uses the anon key only. Row Level Security guarantees that anonymous reads
 * can only ever return articles with status = 'published' and published_at <= now(),
 * so drafts and scheduled posts can't leak even if a query is wrong.
 */

type ArticleRow = Omit<Article, "tags"> & {
  article_tags: { tags: { slug: string } | null }[] | null;
};

function assertOk<T>(data: T | null, error: { message: string } | null, what: string): T {
  if (error) throw new Error(`[supabase] Failed to load ${what}: ${error.message}`);
  return data ?? ([] as unknown as T);
}

export const supabaseRepository: ContentRepository = {
  async listArticles() {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from("articles")
      .select("*, article_tags(tags(slug))")
      .eq("status", "published")
      .lte("published_at", new Date().toISOString())
      .order("published_at", { ascending: false })
      .limit(1000);
    const rows = assertOk(data as ArticleRow[] | null, error, "articles");
    return rows.map(({ article_tags, ...row }) => ({
      ...row,
      tags: (article_tags ?? []).flatMap((t) => (t.tags ? [t.tags.slug] : [])),
    }));
  },
  async listCategories() {
    const supabase = createPublicClient();
    const { data, error } = await supabase.from("categories").select("*").order("display_order");
    return assertOk(data as Category[] | null, error, "categories");
  },
  async listAuthors() {
    const supabase = createPublicClient();
    const { data, error } = await supabase.from("authors").select("*").order("name");
    return assertOk(data as Author[] | null, error, "authors");
  },
  async listTags() {
    const supabase = createPublicClient();
    const { data, error } = await supabase.from("tags").select("id, name, slug").order("name");
    return assertOk(data as Tag[] | null, error, "tags");
  },
};
