import { cacheLife } from "next/cache";
import { getContentSnapshot } from "@/lib/content/content-store";
import { siteConfig } from "@/config/site";

const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const TWO_DAYS = 2 * 24 * 60 * 60 * 1000;

async function getRecentNews() {
  "use cache";
  cacheLife("minutes");
  const { articles } = await getContentSnapshot();
  const cutoff = Date.now() - TWO_DAYS;
  return articles.filter(
    (a) => a.article_type === "news" && !a.no_index && new Date(a.published_at!).getTime() >= cutoff,
  );
}

/**
 * Google News sitemap: news articles from the last 48 hours, as Google's
 * guidelines require. Inclusion in Google News is never guaranteed.
 */
export async function GET() {
  const recent = await getRecentNews();
  const urls = recent
    .map(
      (a) => `  <url>
    <loc>${siteConfig.url}/articles/${a.slug}</loc>
    <news:news>
      <news:publication>
        <news:name>${escape(siteConfig.name)}</news:name>
        <news:language>${siteConfig.language}</news:language>
      </news:publication>
      <news:publication_date>${a.published_at}</news:publication_date>
      <news:title>${escape(a.title)}</news:title>
    </news:news>
  </url>`,
    )
    .join("\n");

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${urls}
</urlset>`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
}
