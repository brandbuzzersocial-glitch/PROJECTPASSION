import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { absoluteUrl } from "@/lib/utils";
import type { ArticleWithRelations, Author, Category } from "@/lib/content/types";
import { categoryPath } from "@/lib/content/paths";

interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  image?: { url: string; width: number; height: number; alt: string };
  noIndex?: boolean;
  type?: "website" | "article" | "profile";
}

/**
 * Builds consistent metadata for every route: canonical URL, Open Graph and
 * X/Twitter cards. The root layout supplies the title template
 * ("%s | Project Passion") and metadataBase.
 */
export function buildMetadata({ title, description, path, image, noIndex, type = "website" }: PageMetaInput): Metadata {
  const img = image ?? {
    url: siteConfig.ogImage.src,
    width: siteConfig.ogImage.width,
    height: siteConfig.ogImage.height,
    alt: siteConfig.name,
  };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      title,
      description,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      images: [img],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [img.url],
      ...(siteConfig.twitterHandle ? { site: siteConfig.twitterHandle } : {}),
    },
    robots: noIndex ? { index: false, follow: true } : undefined,
  };
}

export function articleMetadata(article: ArticleWithRelations): Metadata {
  const title = article.seo_title ?? article.title;
  const description = article.seo_description ?? article.excerpt;
  const path = `/articles/${article.slug}`;
  const base = buildMetadata({
    title,
    description,
    path,
    type: "article",
    noIndex: article.no_index,
    image: {
      url: article.og_image ?? article.featured_image,
      width: article.featured_image_width,
      height: article.featured_image_height,
      alt: article.featured_image_alt,
    },
  });
  return {
    ...base,
    alternates: { canonical: article.canonical_url ?? path },
    authors: [{ name: article.author.name, url: absoluteUrl(`/author/${article.author.slug}`, siteConfig.url) }],
    keywords: article.tagList.map((t) => t.name),
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: article.published_at ?? undefined,
      modifiedTime: article.updated_at,
      section: article.category.name,
      authors: [absoluteUrl(`/author/${article.author.slug}`, siteConfig.url)],
      tags: article.tagList.map((t) => t.name),
    },
  };
}

export function categoryMetadata(category: Category, page = 1): Metadata {
  const suffix = page > 1 ? ` — Page ${page}` : "";
  return buildMetadata({
    title: `${category.seo_title ?? category.name}${suffix}`,
    description: category.seo_description ?? category.description,
    path: page > 1 ? `${categoryPath(category)}/page/${page}` : categoryPath(category),
  });
}

export function authorMetadata(author: Author): Metadata {
  return buildMetadata({
    title: `${author.name}, ${author.designation}`,
    description: author.biography,
    path: `/author/${author.slug}`,
    type: "profile",
  });
}
