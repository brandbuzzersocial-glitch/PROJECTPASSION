import type { ArticleSummary } from "@/lib/content/types";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { SectionHeading } from "@/components/common/SectionHeading";
import { MostRead } from "./MostRead";
import { ui } from "@/config/site";

/** Latest stories in a varied grid, with the Most Read list as a sticky sidebar on desktop. */
export function LatestStories({ articles, mostRead }: { articles: ArticleSummary[]; mostRead: ArticleSummary[] }) {
  const [first, ...rest] = articles;
  return (
    <section aria-labelledby="latest-heading" className="container-page mt-16">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_20rem] xl:grid-cols-[minmax(0,1fr)_22rem]">
        <div>
          <SectionHeading id="latest-heading" title={ui.latest} href="/latest" />
          {first && (
            <div className="mb-10 border-b border-line pb-10">
              <ArticleCard article={first} variant="split" sizes="(min-width: 768px) 40vw, 100vw" />
            </div>
          )}
          <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
            {rest.map((a) => (
              <li key={a.id}>
                <ArticleCard article={a} sizes="(min-width: 1280px) 270px, (min-width: 640px) 45vw, 100vw" />
              </li>
            ))}
          </ul>
        </div>
        <aside className="lg:sticky lg:top-20 lg:self-start">
          <MostRead articles={mostRead} />
        </aside>
      </div>
    </section>
  );
}
