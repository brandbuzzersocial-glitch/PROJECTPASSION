import type { ArticleSummary } from "@/lib/content/types";
import { ArticleCard } from "./ArticleCard";
import { SectionHeading } from "@/components/common/SectionHeading";

interface RelatedArticlesProps {
  title: string;
  articles: ArticleSummary[];
  href?: string;
  id: string;
  columns?: 3 | 4;
}

export function RelatedArticles({ title, articles, href, id, columns = 3 }: RelatedArticlesProps) {
  if (articles.length === 0) return null;
  return (
    <section aria-labelledby={id}>
      <SectionHeading id={id} title={title} href={href} />
      <ul className={columns === 4 ? "grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4" : "grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3"}>
        {articles.map((a) => (
          <li key={a.id}>
            <ArticleCard
              article={a}
              sizes={columns === 4 ? "(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw" : "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
