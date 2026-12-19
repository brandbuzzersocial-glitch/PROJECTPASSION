import Link from "next/link";
import type { ArticleSummary } from "@/lib/content/types";
import { cn, formatDate } from "@/lib/utils";
import { categoryPath } from "@/lib/content/paths";

interface ArticleMetaProps {
  article: ArticleSummary;
  showAuthor?: boolean;
  showReadingTime?: boolean;
  className?: string;
}

/** Byline · date · reading time, used on cards. */
export function ArticleMeta({ article, showAuthor = true, showReadingTime = true, className }: ArticleMetaProps) {
  return (
    <p className={cn("flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.8125rem] text-muted", className)}>
      {showAuthor && (
        <>
          <Link href={`/author/${article.author.slug}`} className="font-medium text-ink-soft hover:text-ink hover:underline underline-offset-2">
            {article.author.name}
          </Link>
          <span aria-hidden="true" className="text-subtle">
            ·
          </span>
        </>
      )}
      <time dateTime={article.published_at!}>{formatDate(article.published_at!, "short")}</time>
      {showReadingTime && (
        <>
          <span aria-hidden="true" className="text-subtle">
            ·
          </span>
          <span>{article.reading_time} min read</span>
        </>
      )}
    </p>
  );
}

export function CategoryLabel({
  article,
  className,
  tone = "accent",
}: {
  article: ArticleSummary;
  className?: string;
  tone?: "accent" | "light";
}) {
  return (
    <Link
      href={categoryPath(article.category)}
      className={cn(
        "kicker inline-block hover:underline underline-offset-4",
        tone === "accent" ? "text-accent" : "text-paper",
        className,
      )}
    >
      {article.category.name}
    </Link>
  );
}
