import "server-only";
import { getContentSnapshot } from "./content-store";
import { markdownToPlainText } from "./markdown";
import type { ArticleSummary, ArticleWithRelations, Paginated, ProjectType, SearchDocument } from "./types";
import { BLUEPRINT_SLUG } from "./paths";
import { siteConfig } from "@/config/site";

/*
 * Article service — the only module UI code should use to read articles.
 * Every function returns published content only.
 */

function toSummary({ content: _content, ...rest }: ArticleWithRelations): ArticleSummary {
  void _content;
  return rest;
}

function paginate<T>(items: T[], page: number, pageSize: number): Paginated<T> {
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  return {
    items: items.slice((safePage - 1) * pageSize, safePage * pageSize),
    page: safePage,
    pageSize,
    total,
    totalPages,
  };
}

export async function getAllArticleSlugs(): Promise<string[]> {
  const { articles } = await getContentSnapshot();
  return articles.map((a) => a.slug);
}

export async function getArticleBySlug(slug: string): Promise<ArticleWithRelations | null> {
  const { articles } = await getContentSnapshot();
  return articles.find((a) => a.slug === slug) ?? null;
}

export async function getLatestArticles(limit: number, exclude: string[] = []): Promise<ArticleSummary[]> {
  const { articles } = await getContentSnapshot();
  return articles
    .filter((a) => !exclude.includes(a.id))
    .slice(0, limit)
    .map(toSummary);
}

export async function getLatestPage(page: number, pageSize = siteConfig.articlesPerPage) {
  const { articles } = await getContentSnapshot();
  return paginate(articles.map(toSummary), page, pageSize);
}

export async function getLatestPageCount(pageSize = siteConfig.articlesPerPage): Promise<number> {
  const { articles } = await getContentSnapshot();
  return Math.max(1, Math.ceil(articles.length / pageSize));
}

/** Hero stories: flagged featured first (newest first), topped up with latest. */
export async function getFeaturedArticles(limit = 3): Promise<ArticleSummary[]> {
  const { articles } = await getContentSnapshot();
  const featured = articles.filter((a) => a.is_featured);
  const fill = articles.filter((a) => !a.is_featured);
  return [...featured, ...fill].slice(0, limit).map(toSummary);
}

export async function getEditorsPicks(limit = 4, exclude: string[] = []): Promise<ArticleSummary[]> {
  const { articles } = await getContentSnapshot();
  return articles
    .filter((a) => a.is_editors_pick && !exclude.includes(a.id))
    .slice(0, limit)
    .map(toSummary);
}

export async function getTrendingArticles(limit = 6): Promise<ArticleSummary[]> {
  const { articles } = await getContentSnapshot();
  const flagged = articles.filter((a) => a.is_trending);
  return flagged
    .sort((a, b) => b.view_count - a.view_count)
    .slice(0, limit)
    .map(toSummary);
}

/**
 * Most read. Uses view_count (mock values for now; in Phase 2 populated from the
 * article_views table or analytics).
 */
export async function getMostRead(limit = 5): Promise<ArticleSummary[]> {
  const { articles } = await getContentSnapshot();
  return [...articles]
    .sort((a, b) => b.view_count - a.view_count)
    .slice(0, limit)
    .map(toSummary);
}

export async function getArticlesByCategory(categorySlug: string): Promise<ArticleSummary[]> {
  const { articles } = await getContentSnapshot();
  return articles.filter((a) => a.category.slug === categorySlug).map(toSummary);
}

/** The Blueprint's stories, newest first; optionally only restaurant or hotel projects. */
export async function getBlueprintArticles(projectType?: ProjectType): Promise<ArticleSummary[]> {
  const all = await getArticlesByCategory(BLUEPRINT_SLUG);
  return projectType ? all.filter((a) => a.project_type === projectType) : all;
}

export async function getCategoryPage(categorySlug: string, page: number, pageSize = siteConfig.articlesPerPage) {
  return paginate(await getArticlesByCategory(categorySlug), page, pageSize);
}

export async function getArticlesByAuthor(authorSlug: string): Promise<ArticleSummary[]> {
  const { articles } = await getContentSnapshot();
  return articles.filter((a) => a.author.slug === authorSlug).map(toSummary);
}

/** Related = most shared tags, then same category, then recency. */
export async function getRelatedArticles(article: ArticleWithRelations, limit = 3): Promise<ArticleSummary[]> {
  const { articles } = await getContentSnapshot();
  const tagSet = new Set(article.tags);
  return articles
    .filter((a) => a.id !== article.id)
    .map((a) => ({
      a,
      score: a.tags.filter((t) => tagSet.has(t)).length * 2 + (a.category_id === article.category_id ? 1 : 0),
    }))
    .filter((x) => x.score > 0)
    .sort((x, y) => y.score - x.score)
    .slice(0, limit)
    .map((x) => toSummary(x.a));
}

export async function getMoreFromCategory(article: ArticleWithRelations, limit = 4, exclude: string[] = []) {
  const { articles } = await getContentSnapshot();
  return articles
    .filter((a) => a.category_id === article.category_id && a.id !== article.id && !exclude.includes(a.id))
    .slice(0, limit)
    .map(toSummary);
}

/**
 * Search index for the client-side search page. Bodies are trimmed to keep the
 * payload small. Phase 2: replace with a route handler backed by Postgres
 * full-text search (see supabase/schema.sql: articles.search_vector).
 */
export async function getSearchDocuments(): Promise<SearchDocument[]> {
  const { articles } = await getContentSnapshot();
  return articles.map((a) => ({
    slug: a.slug,
    title: a.title,
    excerpt: a.excerpt,
    body: markdownToPlainText(a.content).slice(0, 1500),
    category: a.category.name,
    categorySlug: a.category.slug,
    author: a.author.name,
    publishedAt: a.published_at!,
    image: a.featured_image,
    imageAlt: a.featured_image_alt,
    tags: a.tagList.map((t) => t.name),
  }));
}
