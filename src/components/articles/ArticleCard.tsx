import Image from "next/image";
import Link from "next/link";
import type { ArticleSummary } from "@/lib/content/types";
import { ArticleMeta, CategoryLabel } from "./ArticleMeta";
import { articleTypeLabel, cn } from "@/lib/utils";

export type ArticleCardVariant = "standard" | "large" | "split" | "horizontal" | "compact" | "text";

interface ArticleCardProps {
  article: ArticleSummary;
  variant?: ArticleCardVariant;
  /** Responsive `sizes` for the image; defaults suit a 3-column grid. */
  sizes?: string;
  priority?: boolean;
  headingLevel?: "h2" | "h3" | "h4";
  showExcerpt?: boolean;
  showCategory?: boolean;
  className?: string;
}

const headlineSize: Record<ArticleCardVariant, string> = {
  large: "text-[1.625rem] leading-[1.15] sm:text-[2rem]",
  split: "text-[1.625rem] leading-[1.15] sm:text-[2rem]",
  standard: "text-[1.25rem] leading-[1.2]",
  horizontal: "text-[1.125rem] leading-[1.25] sm:text-[1.25rem]",
  compact: "text-[1.0625rem] leading-[1.25]",
  text: "text-[1.125rem] leading-[1.25]",
};

/**
 * The workhorse editorial card. Headline and image link to the article; the
 * category and author are separate links (no nested anchors).
 */
export function ArticleCard({
  article,
  variant = "standard",
  sizes = "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw",
  priority,
  headingLevel: Heading = "h3",
  showExcerpt = variant !== "compact" && variant !== "text",
  showCategory = true,
  className,
}: ArticleCardProps) {
  const href = `/articles/${article.slug}`;
  const showImage = variant !== "text";
  const isHorizontal = variant === "horizontal" || variant === "compact";
  const rawType = article.article_type !== "news" ? articleTypeLabel[article.article_type] : null;
  const typeLabel = rawType && rawType !== article.category.name ? rawType : null;

  return (
    <article
      className={cn(
        "group relative",
        isHorizontal
          ? "grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4"
          : variant === "split"
            ? "grid items-center gap-5 md:grid-cols-2 md:gap-8"
            : "flex flex-col",
        className,
      )}
    >
      {showImage && (
        <div
          className={cn(
            "overflow-hidden bg-paper-deep",
            isHorizontal ? "order-2 w-28 sm:w-36" : variant === "split" ? "" : "mb-4",
            variant === "compact" && "w-24 sm:w-28",
          )}
        >
          <Image
            src={article.featured_image}
            alt=""
            width={article.featured_image_width}
            height={article.featured_image_height}
            sizes={isHorizontal ? "144px" : sizes}
            preload={priority}
            className={cn(
              "h-auto w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]",
              isHorizontal ? "aspect-square" : "aspect-[16/10]",
            )}
          />
        </div>
      )}
      <div className={cn("min-w-0", isHorizontal && "order-1")}>
        {(showCategory || typeLabel) && (
          <div className="relative z-10 mb-2 flex w-fit flex-wrap items-center gap-x-2">
            {showCategory && <CategoryLabel article={article} />}
            {typeLabel && (
              <span className="kicker text-muted">
                {showCategory && (
                  <span aria-hidden="true" className="mr-2 text-subtle">
                    /
                  </span>
                )}
                {typeLabel}
              </span>
            )}
          </div>
        )}
        <Heading className={cn("headline text-ink", headlineSize[variant])}>
          {/* Stretched link: the whole card is clickable via one accessible link. */}
          <Link href={href} className="link-underline after:absolute after:inset-0 after:content-[''] hover:text-ink-soft focus-visible:outline-offset-4">
            {article.title}
          </Link>
        </Heading>
        {showExcerpt && (
          <p
            className={cn(
              "mt-2.5 text-[0.95rem] leading-relaxed text-muted",
              variant === "large" || variant === "split" ? "text-[1.0625rem] sm:line-clamp-3" : "line-clamp-3",
            )}
          >
            {article.excerpt}
          </p>
        )}
        <ArticleMeta
          article={article}
          className="relative z-10 mt-3 w-fit"
          showAuthor={variant !== "compact"}
          showReadingTime={variant !== "compact"}
        />
      </div>
    </article>
  );
}
