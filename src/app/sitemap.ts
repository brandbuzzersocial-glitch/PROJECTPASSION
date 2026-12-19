import type { MetadataRoute } from "next";
import { getContentSnapshot } from "@/lib/content/content-store";
import { getLatestPageCount } from "@/lib/content/article-service";
import { blueprintPages, isBlueprint } from "@/lib/content/paths";
import { hospitalityNav, siteConfig } from "@/config/site";
import { isHospitality } from "@/lib/hospitality/guard";
import { getIssues } from "@/lib/hospitality/service";

/** XML sitemap: static pages, sections (with pagination), authors and every published article. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { articles, categories, authors } = await getContentSnapshot();
  const url = (p: string) => `${siteConfig.url}${p}`;
  const newest = articles[0]?.updated_at;

  const staticPages: MetadataRoute.Sitemap = [
    { url: url("/"), lastModified: newest, changeFrequency: "hourly", priority: 1 },
    { url: url("/latest"), lastModified: newest, changeFrequency: "hourly", priority: 0.8 },
    { url: url("/trending"), lastModified: newest, changeFrequency: "daily", priority: 0.6 },
    ...["/about", "/contact", "/newsletter", "/editorial-policy", "/privacy-policy", "/terms-and-conditions"].map((p) => ({
      url: url(p),
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];

  const latestPages = Array.from({ length: Math.max(0, (await getLatestPageCount()) - 1) }, (_, i) => ({
    url: url(`/latest/page/${i + 2}`),
    changeFrequency: "daily" as const,
    priority: 0.4,
  }));

  const sectionPages: MetadataRoute.Sitemap = categories.filter((c) => !isBlueprint(c)).flatMap((c) => {
    const inCategory = articles.filter((a) => a.category_id === c.id);
    if (inCategory.length === 0) return [];
    const pages = Math.max(1, Math.ceil(inCategory.length / siteConfig.articlesPerPage));
    return Array.from({ length: pages }, (_, i) => ({
      url: url(i === 0 ? `/category/${c.slug}` : `/category/${c.slug}/page/${i + 1}`),
      lastModified: inCategory[0].updated_at,
      changeFrequency: "daily" as const,
      priority: i === 0 ? 0.7 : 0.4,
    }));
  });

  // The Blueprint: main interviews page plus restaurant and hotel project pages (only those with stories)
  const blueprint = categories.find(isBlueprint);
  const blueprintStories = blueprint ? articles.filter((a) => a.category_id === blueprint.id) : [];
  const blueprintSitemap: MetadataRoute.Sitemap =
    blueprintStories.length === 0
      ? []
      : [
          { url: url("/blueprint"), lastModified: blueprintStories[0].updated_at, changeFrequency: "weekly" as const, priority: 0.7 },
          ...(Object.keys(blueprintPages) as (keyof typeof blueprintPages)[])
            .filter((t) => blueprintStories.some((a) => a.project_type === t))
            .map((t) => ({ url: url(blueprintPages[t].path), changeFrequency: "weekly" as const, priority: 0.5 })),
        ];

  const authorPages: MetadataRoute.Sitemap = authors
    .filter((a) => articles.some((art) => art.author_id === a.id))
    .map((a) => ({ url: url(`/author/${a.slug}`), changeFrequency: "weekly" as const, priority: 0.4 }));

  const articlePages: MetadataRoute.Sitemap = articles
    .filter((a) => !a.no_index && !a.canonical_url)
    .map((a) => ({
      url: url(`/articles/${a.slug}`),
      lastModified: a.updated_at,
      changeFrequency: "weekly" as const,
      priority: 0.7,
      images: [url(a.featured_image)],
    }));

  // Variation 2 (hospitality) feature pages
  const hospitalityPages: MetadataRoute.Sitemap = isHospitality
    ? [
        ...hospitalityNav.map((n) => ({ url: url(n.href), changeFrequency: "daily" as const, priority: 0.6 })),
        ...(await getIssues()).map((i) => ({ url: url(`/magazine/${i.slug}`), lastModified: i.published_at, changeFrequency: "monthly" as const, priority: 0.5, images: [url(i.cover_image)] })),
      ]
    : [];

  return [...staticPages, ...latestPages, ...sectionPages, ...blueprintSitemap, ...authorPages, ...hospitalityPages, ...articlePages];
}
