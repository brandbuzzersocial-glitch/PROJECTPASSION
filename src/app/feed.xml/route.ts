import { getLatestArticles } from "@/lib/content/article-service";
import { siteConfig } from "@/config/site";

const escape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

/** RSS 2.0 feed of the 30 most recent stories (for feed readers and aggregators). */
export async function GET() {
  const articles = await getLatestArticles(30);
  const items = articles
    .map((a) => {
      const link = `${siteConfig.url}/articles/${a.slug}`;
      return `    <item>
      <title>${escape(a.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <description>${escape(a.excerpt)}</description>
      <category>${escape(a.category.name)}</category>
      <dc:creator>${escape(a.author.name)}</dc:creator>
      <pubDate>${new Date(a.published_at!).toUTCString()}</pubDate>
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${escape(siteConfig.name)}</title>
    <link>${siteConfig.url}</link>
    <description>${escape(siteConfig.description)}</description>
    <language>${siteConfig.language}</language>
    <atom:link href="${siteConfig.url}/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
