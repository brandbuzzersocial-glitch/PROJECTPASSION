import type { ArticleSummary } from "@/lib/content/types";
import { FeaturedArticle } from "@/components/articles/FeaturedArticle";
import { ArticleCard } from "@/components/articles/ArticleCard";

export function HeroSection({ articles, alsoToday = [] }: { articles: ArticleSummary[]; alsoToday?: ArticleSummary[] }) {
  const [lead, ...secondary] = articles;
  if (!lead) return null;
  return (
    <section aria-label="Top stories" className="container-page pt-8 sm:pt-10">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-0">
        <div className="lg:border-r lg:border-line lg:pr-10">
          <FeaturedArticle article={lead} />
          {alsoToday.length > 0 && (
            <div className="mt-8 border-t border-line pt-6">
              <h2 className="kicker mb-4 text-muted">Also today</h2>
              <ul className="grid gap-6 sm:grid-cols-2 sm:gap-8">
                {alsoToday.map((a) => (
                  <li key={a.id}>
                    <ArticleCard article={a} variant="text" headingLevel="h3" />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <ul className="grid gap-8 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-1 lg:content-start lg:border-t-0 lg:pl-10 lg:pt-0">
          {secondary.map((a, i) => (
            <li key={a.id} className={i > 0 ? "lg:border-t lg:border-line lg:pt-8" : undefined}>
              <ArticleCard
                article={a}
                headingLevel="h2"
                sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 100vw"
                priority={i === 0}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
