import Image from "next/image";
import Link from "next/link";
import { Clock } from "lucide-react";
import type { ArticleWithRelations } from "@/lib/content/types";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { SocialShare } from "@/components/common/SocialShare";
import { articleTypeLabel, formatDate } from "@/lib/utils";
import { categoryPath } from "@/lib/content/paths";

export function ArticleHeader({ article, shareUrl }: { article: ArticleWithRelations; shareUrl: string }) {
  const updated =
    article.published_at &&
    new Date(article.updated_at).getTime() - new Date(article.published_at).getTime() > 60 * 60 * 1000;

  return (
    <header>
      <div className="mx-auto max-w-[var(--container-reading)] lg:max-w-3xl">
        <Breadcrumbs
          className="mb-8"
          items={[
            { name: article.category.name, href: categoryPath(article.category) },
            { name: article.title, href: `/articles/${article.slug}` },
          ]}
        />
        <div className="mb-4 flex items-center gap-2">
          <Link href={categoryPath(article.category)} className="kicker text-accent hover:underline underline-offset-4">
            {article.category.name}
          </Link>
          {article.article_type !== "news" && (
            <span className="kicker text-muted">
              <span aria-hidden="true" className="mr-2 text-subtle">
                /
              </span>
              {articleTypeLabel[article.article_type]}
            </span>
          )}
        </div>
        <h1
          className="headline text-[2.125rem] leading-[1.08] text-ink sm:text-5xl lg:text-[3.5rem]"
          style={{ fontVariationSettings: '"opsz" 72' }}
        >
          {article.title}
        </h1>
        <p className="mt-5 font-serif text-[1.25rem] leading-relaxed text-ink-soft sm:text-[1.4375rem]">{article.excerpt}</p>

        <div className="mt-8 flex flex-col gap-5 border-y border-line py-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            {article.author.profile_image && (
              <Image
                src={article.author.profile_image}
                alt=""
                width={48}
                height={48}
                className="size-12 rounded-full bg-paper-deep object-cover"
              />
            )}
            <div className="text-sm">
              <p>
                By{" "}
                <Link href={`/author/${article.author.slug}`} rel="author" className="font-semibold text-ink hover:underline underline-offset-2">
                  {article.author.name}
                </Link>
                <span className="text-muted">, {article.author.designation}</span>
              </p>
              <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-muted">
                <span>
                  Published <time dateTime={article.published_at!}>{formatDate(article.published_at!)}</time>
                </span>
                {updated && (
                  <span>
                    · Updated <time dateTime={article.updated_at}>{formatDate(article.updated_at)}</time>
                  </span>
                )}
                <span className="inline-flex items-center gap-1">
                  · <Clock className="size-3.5" aria-hidden="true" /> {article.reading_time} min read
                </span>
              </p>
            </div>
          </div>
          <SocialShare url={shareUrl} title={article.title} />
        </div>
      </div>

      <figure className="mx-auto mt-10 max-w-5xl">
        <Image
          src={article.featured_image}
          alt={article.featured_image_alt}
          width={article.featured_image_width}
          height={article.featured_image_height}
          preload
          fetchPriority="high"
          sizes="(min-width: 1024px) 1024px, 100vw"
          className="h-auto w-full bg-paper-deep"
        />
        {(article.image_caption || article.image_credit) && (
          <figcaption className="mt-3 text-sm leading-relaxed text-muted">
            {article.image_caption}
            {article.image_credit && <span className="text-subtle"> {article.image_credit}</span>}
          </figcaption>
        )}
      </figure>
    </header>
  );
}
