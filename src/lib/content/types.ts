/**
 * Content model. Field names mirror the planned Supabase schema
 * (supabase/schema.sql) so the repository layer can map rows 1:1.
 */

export type UUID = string;
export type ISODateString = string;

export type ArticleStatus = "draft" | "scheduled" | "published" | "archived";

/**
 * Editorial format. Drives labelling and structured data:
 * only `news` is published as schema.org NewsArticle; everything else is Article,
 * with `opinion` additionally typed as OpinionNewsArticle.
 */
export type ArticleType = "news" | "feature" | "longform" | "interview" | "opinion" | "guide";

/** The Blueprint only: which kind of project a story covers. Null for every other story. */
export type ProjectType = "restaurant" | "hotel";

export interface Article {
  id: UUID;
  title: string;
  slug: string;
  excerpt: string;
  /** Markdown subset — see lib/content/markdown.ts for what is supported. */
  content: string;
  article_type: ArticleType;
  featured_image: string;
  featured_image_alt: string;
  featured_image_width: number;
  featured_image_height: number;
  image_caption: string | null;
  image_credit: string | null;
  category_id: UUID;
  author_id: UUID;
  status: ArticleStatus;
  is_featured: boolean;
  is_trending: boolean;
  is_editors_pick: boolean;
  published_at: ISODateString | null;
  updated_at: ISODateString;
  created_at: ISODateString;
  seo_title: string | null;
  seo_description: string | null;
  canonical_url: string | null;
  og_image: string | null;
  /** When true the article is published but excluded from search engines. */
  no_index: boolean;
  /** Minutes. Computed from content when null. */
  reading_time: number | null;
  view_count: number;
  tags: string[]; // tag slugs
  project_type: ProjectType | null;
}

export interface Category {
  id: UUID;
  name: string;
  slug: string;
  description: string;
  image: string | null;
  display_order: number;
  seo_title: string | null;
  seo_description: string | null;
  created_at: ISODateString;
}

export type AuthorSocialLinks = Partial<Record<"x" | "linkedin" | "instagram" | "website", string>>;

export interface Author {
  id: UUID;
  name: string;
  slug: string;
  profile_image: string | null;
  designation: string;
  biography: string;
  social_links: AuthorSocialLinks;
  created_at: ISODateString;
}

export interface Tag {
  id: UUID;
  name: string;
  slug: string;
}

/** An article joined with the records the UI needs to render it. */
export interface ArticleWithRelations extends Omit<Article, "reading_time"> {
  reading_time: number;
  category: Category;
  author: Author;
  tagList: Tag[];
}

/** Lightweight shape for cards and lists — avoids shipping full article bodies. */
export type ArticleSummary = Omit<ArticleWithRelations, "content">;

export interface Paginated<T> {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

/** Compact record sent to the browser for client-side search. */
export interface SearchDocument {
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  category: string;
  categorySlug: string;
  author: string;
  publishedAt: ISODateString;
  image: string;
  imageAlt: string;
  tags: string[];
}
