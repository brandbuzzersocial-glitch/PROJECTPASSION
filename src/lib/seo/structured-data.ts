import { siteConfig } from "@/config/site";
import { absoluteUrl } from "@/lib/utils";
import type { ArticleWithRelations, Author } from "@/lib/content/types";

/*
 * schema.org JSON-LD builders. Only factual fields that exist in the content model
 * are emitted. News articles use NewsArticle; opinion uses OpinionNewsArticle;
 * everything else (features, guides, interviews, long reads) uses Article.
 */

const url = (p: string) => absoluteUrl(p, siteConfig.url);

const ORG_ID = `${siteConfig.url}/#organization`;
const SITE_ID = `${siteConfig.url}/#website`;

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "NewsMediaOrganization",
    "@id": ORG_ID,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: {
      "@type": "ImageObject",
      url: url(siteConfig.logo.dark.src),
      width: siteConfig.logo.dark.width,
      height: siteConfig.logo.dark.height,
    },
    sameAs: siteConfig.social.map((s) => s.href).filter((h) => !/^https:\/\/(www\.)?[a-z]+\.com\/$/.test(h)),
    publishingPrinciples: url("/editorial-policy"),
    ethicsPolicy: url("/editorial-policy"),
    correctionsPolicy: url("/editorial-policy#corrections"),
    contactPoint: { "@type": "ContactPoint", contactType: "editorial", url: url("/contact") },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": SITE_ID,
    name: siteConfig.name,
    url: siteConfig.url,
    inLanguage: siteConfig.language,
    publisher: { "@id": ORG_ID },
    potentialAction: {
      "@type": "SearchAction",
      target: { "@type": "EntryPoint", urlTemplate: `${siteConfig.url}/search?q={search_term_string}` },
      "query-input": "required name=search_term_string",
    },
  };
}

function schemaTypeFor(article: ArticleWithRelations) {
  if (article.article_type === "news") return "NewsArticle";
  if (article.article_type === "opinion") return "OpinionNewsArticle";
  return "Article";
}

export function articleSchema(article: ArticleWithRelations) {
  return {
    "@context": "https://schema.org",
    "@type": schemaTypeFor(article),
    "@id": `${url(`/articles/${article.slug}`)}#article`,
    headline: article.title,
    description: article.excerpt,
    image: [url(article.featured_image)],
    datePublished: article.published_at,
    dateModified: article.updated_at,
    articleSection: article.category.name,
    keywords: article.tagList.map((t) => t.name).join(", "),
    inLanguage: siteConfig.language,
    mainEntityOfPage: { "@type": "WebPage", "@id": url(`/articles/${article.slug}`) },
    author: [
      {
        "@type": "Person",
        name: article.author.name,
        url: url(`/author/${article.author.slug}`),
        jobTitle: article.author.designation,
      },
    ],
    publisher: { "@id": ORG_ID },
    isAccessibleForFree: true,
  };
}

export function breadcrumbSchema(items: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: url(item.href),
    })),
  };
}

export function personSchema(author: Author) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      name: author.name,
      jobTitle: author.designation,
      description: author.biography,
      url: url(`/author/${author.slug}`),
      ...(author.profile_image ? { image: url(author.profile_image) } : {}),
      worksFor: { "@id": ORG_ID },
      sameAs: Object.values(author.social_links).filter(Boolean),
    },
  };
}
