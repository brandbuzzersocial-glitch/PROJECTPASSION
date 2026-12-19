import type { ArticleSummary } from "@/lib/content/types";
import { ArticleCard } from "@/components/articles/ArticleCard";

/** Curated band on a warm background to break the rhythm of the page. */
export function EditorsPicks({ articles }: { articles: ArticleSummary[] }) {
  if (articles.length === 0) return null;
  return (
    <section aria-labelledby="editors-picks-heading" className="mt-20 bg-paper-warm py-14">
      <div className="container-page">
        <div className="mb-8 flex flex-col gap-2 border-t-2 border-line-strong pt-3 sm:flex-row sm:items-baseline sm:justify-between">
          <h2 id="editors-picks-heading" className="headline text-2xl text-ink sm:text-[1.75rem]">
            Editor&apos;s picks
          </h2>
          <p className="text-[0.95rem] text-muted">Handpicked stories worth your time this week.</p>
        </div>
        <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {articles.map((a) => (
            <li key={a.id}>
              <ArticleCard article={a} sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
