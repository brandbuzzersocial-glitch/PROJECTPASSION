import type { ArticleSummary } from "@/lib/content/types";
import { ArticleCard } from "./ArticleCard";
import { cn } from "@/lib/utils";

interface ArticleGridProps {
  articles: ArticleSummary[];
  columns?: 2 | 3 | 4;
  className?: string;
  priorityCount?: number;
  emptyMessage?: string;
}

const cols = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
};

const sizes = {
  2: "(min-width: 640px) 45vw, 100vw",
  3: "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw",
  4: "(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw",
};

export function ArticleGrid({ articles, columns = 3, className, priorityCount = 0, emptyMessage }: ArticleGridProps) {
  if (articles.length === 0) {
    return (
      <p className="border-y border-line py-12 text-center text-muted">
        {emptyMessage ?? "There are no articles here yet. Please check back soon."}
      </p>
    );
  }
  return (
    <ul className={cn("grid grid-cols-1 gap-x-8 gap-y-10", cols[columns], className)}>
      {articles.map((article, i) => (
        <li key={article.id}>
          <ArticleCard article={article} sizes={sizes[columns]} priority={i < priorityCount} />
        </li>
      ))}
    </ul>
  );
}
