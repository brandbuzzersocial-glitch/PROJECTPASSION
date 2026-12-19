import type { Article, ArticleStatus, ArticleType, Author, Category, ProjectType } from "../types";
import { authors, categories } from "./taxonomy";

export interface ArticleInput {
  slug: string;
  title: string;
  excerpt: string;
  type: ArticleType;
  category: string; // category slug
  author: string; // author slug
  publishedAt: string | null;
  updatedAt?: string;
  views: number;
  tags: string[];
  imageAlt: string;
  caption?: string;
  featured?: boolean;
  trending?: boolean;
  editorsPick?: boolean;
  status?: ArticleStatus;
  seoTitle?: string;
  seoDescription?: string;
  /** The Blueprint only. */
  projectType?: ProjectType;
  content: string;
}

/**
 * Creates a builder that turns compact definitions into fully-typed Article
 * records for one dataset (its own categories, authors and id range).
 */
export function createArticleFactory(opts: { categories: Category[]; authors: Author[]; idPrefix: string }) {
  let counter = 0;
  return function defineArticle(input: ArticleInput): Article {
  counter += 1;
  const category = opts.categories.find((c) => c.slug === input.category);
  const author = opts.authors.find((a) => a.slug === input.author);
  if (!category) throw new Error(`Unknown category "${input.category}" in ${input.slug}`);
  if (!author) throw new Error(`Unknown author "${input.author}" in ${input.slug}`);
  const created = input.publishedAt ?? "2026-12-01T09:00:00.000Z";

  return {
    id: `${opts.idPrefix}-0000-4000-8000-${String(counter).padStart(12, "0")}`,
    title: input.title,
    slug: input.slug,
    excerpt: input.excerpt,
    content: input.content.trim(),
    article_type: input.type,
    featured_image: `/images/articles/${input.slug}.webp`,
    featured_image_alt: input.imageAlt,
    featured_image_width: 1600,
    featured_image_height: 1000,
    image_caption: input.caption ?? null,
    image_credit: "Illustration: Project Passion Studio (sample artwork)",
    category_id: category.id,
    author_id: author.id,
    status: input.status ?? "published",
    is_featured: input.featured ?? false,
    is_trending: input.trending ?? false,
    is_editors_pick: input.editorsPick ?? false,
    published_at: input.publishedAt,
    updated_at: input.updatedAt ?? created,
    created_at: created,
    seo_title: input.seoTitle ?? null,
    seo_description: input.seoDescription ?? null,
    canonical_url: null,
    og_image: null,
    no_index: false,
    reading_time: null,
    view_count: input.views,
    tags: input.tags,
    project_type: input.projectType ?? null,
  };
  };
}

/** Builder for the Variation 1 (editorial) sample dataset. */
export const defineArticle = createArticleFactory({ categories, authors, idPrefix: "0a000000" });
