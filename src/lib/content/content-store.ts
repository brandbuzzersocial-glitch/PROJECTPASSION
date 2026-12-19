import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { getRepository } from "./repository";
import { estimateReadingTime } from "./markdown";
import type { Article, ArticleWithRelations, Author, Category, Tag } from "./types";

export const CONTENT_CACHE_TAG = "content";

export interface ContentSnapshot {
  articles: ArticleWithRelations[]; // published only, newest first
  categories: Category[]; // ordered by display_order
  authors: Author[];
  tags: Tag[];
}

/** Public visibility rule. Mirrored by the RLS policy in supabase/schema.sql. */
export function isPubliclyVisible(article: Article, now: number): boolean {
  return (
    article.status === "published" &&
    article.published_at !== null &&
    new Date(article.published_at).getTime() <= now
  );
}

/**
 * Loads every public record once and joins relations. Cached for hours and tagged
 * so the future admin dashboard can call revalidateTag("content") after a publish.
 *
 * Note: a scheduled article becomes visible on the first cache refresh after its
 * publish time. Phase 2 should trigger revalidation from a scheduled job.
 */
export async function getContentSnapshot(): Promise<ContentSnapshot> {
  "use cache";
  cacheLife("hours");
  cacheTag(CONTENT_CACHE_TAG);

  const repo = await getRepository();
  const [rawArticles, categories, authors, tags] = await Promise.all([
    repo.listArticles(),
    repo.listCategories(),
    repo.listAuthors(),
    repo.listTags(),
  ]);

  const now = Date.now();
  const categoryById = new Map(categories.map((c) => [c.id, c]));
  const authorById = new Map(authors.map((a) => [a.id, a]));
  const tagBySlug = new Map(tags.map((t) => [t.slug, t]));

  const articles = rawArticles
    .filter((a) => isPubliclyVisible(a, now))
    .flatMap((a): ArticleWithRelations[] => {
      const category = categoryById.get(a.category_id);
      const author = authorById.get(a.author_id);
      if (!category || !author) return []; // orphaned record: never render half an article
      return [
        {
          ...a,
          reading_time: a.reading_time ?? estimateReadingTime(a.content),
          category,
          author,
          tagList: a.tags.flatMap((slug) => {
            const tag = tagBySlug.get(slug);
            return tag ? [tag] : [];
          }),
        },
      ];
    })
    .sort((a, b) => new Date(b.published_at!).getTime() - new Date(a.published_at!).getTime());

  return {
    articles,
    categories: [...categories].sort((a, b) => a.display_order - b.display_order),
    authors,
    tags,
  };
}
