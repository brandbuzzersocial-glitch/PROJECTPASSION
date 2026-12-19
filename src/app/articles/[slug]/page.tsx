import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleHeader } from "@/components/articles/ArticleHeader";
import { ArticleBody } from "@/components/articles/ArticleBody";
import { ReadingProgress } from "@/components/articles/ReadingProgress";
import { TableOfContents, TableOfContentsMobile } from "@/components/articles/TableOfContents";
import { AuthorBio } from "@/components/articles/AuthorBio";
import { RelatedArticles } from "@/components/articles/RelatedArticles";
import { SocialShare } from "@/components/common/SocialShare";
import { BackToTop } from "@/components/common/BackToTop";
import { JsonLd } from "@/components/common/JsonLd";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import {
  getAllArticleSlugs,
  getArticleBySlug,
  getMoreFromCategory,
  getRelatedArticles,
} from "@/lib/content/article-service";
import { getTableOfContents, parseMarkdown } from "@/lib/content/markdown";
import { articleMetadata } from "@/lib/seo/metadata";
import { articleSchema } from "@/lib/seo/structured-data";
import { siteConfig } from "@/config/site";
import { absoluteUrl } from "@/lib/utils";
import { PLACEHOLDER_PARAM } from "@/lib/routing";
import { categoryPath } from "@/lib/content/paths";

/**
 * Every article is fully static. Slugs published after the build are rendered
 * on first request (and cached); unknown slugs return a real 404 status.
 */
export const ensureStatic = "navigation";

export async function generateStaticParams() {
  const slugs = await getAllArticleSlugs();
  // Cache Components needs at least one param to validate the route at build time.
  return slugs.length > 0 ? slugs.map((slug) => ({ slug })) : [{ slug: PLACEHOLDER_PARAM }];
}

export async function generateMetadata({ params }: PageProps<"/articles/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return { title: "Article not found", robots: { index: false } };
  return articleMetadata(article);
}

export default async function ArticlePage({ params }: PageProps<"/articles/[slug]">) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  const blocks = parseMarkdown(article.content);
  const toc = getTableOfContents(blocks).filter((e) => e.level === 2);
  const showToc = toc.length >= 3;
  const related = await getRelatedArticles(article, 3);
  const more = await getMoreFromCategory(article, 4, related.map((a) => a.id));
  const shareUrl = absoluteUrl(`/articles/${article.slug}`, siteConfig.url);

  return (
    <>
      <ReadingProgress targetId="article-body" />
      <JsonLd data={articleSchema(article)} />

      <article className="container-page pt-8 sm:pt-12">
        <ArticleHeader article={article} shareUrl={shareUrl} />

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,var(--container-reading))_minmax(0,1fr)] lg:gap-12">
          <aside className="hidden lg:block">{showToc && <TableOfContents entries={toc} />}</aside>

          <div id="article-body" className="min-w-0">
            {showToc && <TableOfContentsMobile entries={toc} />}
            <ArticleBody blocks={blocks} />

            {article.tagList.length > 0 && (
              <div className="mt-12 flex flex-wrap items-center gap-2">
                <span className="kicker mr-1 text-muted">Topics</span>
                {article.tagList.map((tag) => (
                  <Link
                    key={tag.id}
                    href={`/search?q=${encodeURIComponent(tag.name)}`}
                    className="rounded-full border border-line px-3 py-1 text-sm text-ink-soft hover:border-ink hover:text-ink"
                  >
                    {tag.name}
                  </Link>
                ))}
              </div>
            )}

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
              <SocialShare url={shareUrl} title={article.title} />
              <BackToTop />
            </div>

            <div className="mt-10">
              <AuthorBio author={article.author} />
            </div>

            <section aria-labelledby="article-newsletter" className="mt-10 rounded-xs bg-paper-warm p-6 sm:p-8">
              <h2 id="article-newsletter" className="headline text-2xl text-ink">
                Enjoyed this? Get the weekly briefing.
              </h2>
              <p className="mb-5 mt-2 text-[0.95rem] text-muted">Our editors&apos; pick of the week&apos;s best stories, free.</p>
              <NewsletterForm source={`article:${article.slug}`} />
            </section>
          </div>

          <div className="hidden lg:block" aria-hidden="true" />
        </div>
      </article>

      <div className="container-page mt-20 space-y-16">
        <RelatedArticles id="related-heading" title="Related stories" articles={related} />
        <RelatedArticles
          id="more-category-heading"
          title={`More from ${article.category.name}`}
          articles={more}
          href={categoryPath(article.category)}
          columns={4}
        />
      </div>
    </>
  );
}
