import Image from "next/image";
import Link from "next/link";
import type { ArticleSummary } from "@/lib/content/types";
import { ArticleMeta, CategoryLabel } from "./ArticleMeta";
import { articleTypeLabel } from "@/lib/utils";

/** The lead story: largest image, largest headline, LCP-optimised (preloaded). */
export function FeaturedArticle({ article }: { article: ArticleSummary }) {
  const href = `/articles/${article.slug}`;
  return (
    <article className="group relative">
      <div className="overflow-hidden bg-paper-deep">
        <Image
          src={article.featured_image}
          alt=""
          width={article.featured_image_width}
          height={article.featured_image_height}
          preload
          fetchPriority="high"
          sizes="(min-width: 1280px) 820px, (min-width: 1024px) 64vw, 100vw"
          className="aspect-[16/10] h-auto w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
        />
      </div>
      <div className="mt-5">
        <div className="relative z-10 mb-3 flex w-fit items-center gap-2">
          <CategoryLabel article={article} />
          {article.article_type !== "news" && (
            <span className="kicker text-muted">
              <span aria-hidden="true" className="mr-2 text-subtle">
                /
              </span>
              {articleTypeLabel[article.article_type]}
            </span>
          )}
        </div>
        <h2 className="headline text-[2rem] leading-[1.08] text-ink sm:text-[2.75rem] lg:text-[3.25rem]" style={{ fontVariationSettings: '"opsz" 72' }}>
          <Link href={href} className="link-underline after:absolute after:inset-0 after:content-['']">
            {article.title}
          </Link>
        </h2>
        <p className="mt-4 max-w-2xl font-serif text-[1.1875rem] leading-relaxed text-ink-soft">{article.excerpt}</p>
        <ArticleMeta article={article} className="relative z-10 mt-4 w-fit" />
      </div>
    </article>
  );
}
