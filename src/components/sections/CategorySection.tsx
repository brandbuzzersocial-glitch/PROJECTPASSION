import type { ArticleSummary, Category } from "@/lib/content/types";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { SectionHeading } from "@/components/common/SectionHeading";
import { categoryPath } from "@/lib/content/paths";

interface CategorySectionProps {
  category: Category;
  articles: ArticleSummary[];
  layout?: "full" | "compact";
}

/**
 * A category block: lead story plus supporting stories and a "view all" link.
 * "full" spans the page; "compact" is designed to sit two-up.
 */
export function CategorySection({ category, articles, layout = "full" }: CategorySectionProps) {
  const [lead, ...supporting] = articles;
  if (!lead) return null;
  const headingId = `section-${category.slug}`;

  if (layout === "compact") {
    return (
      <section aria-labelledby={headingId}>
        <SectionHeading id={headingId} title={category.name} href={categoryPath(category)} />
        <ArticleCard article={lead} showCategory={false} sizes="(min-width: 1024px) 40vw, 100vw" />
        <ul className="mt-6 divide-y divide-line border-t border-line">
          {supporting.slice(0, 2).map((a) => (
            <li key={a.id} className="py-4">
              <ArticleCard article={a} variant="text" showCategory={false} />
            </li>
          ))}
        </ul>
      </section>
    );
  }

  return (
    <section aria-labelledby={headingId} className="container-page mt-16">
      <SectionHeading id={headingId} title={category.name} href={categoryPath(category)} description={category.description} />
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <ArticleCard article={lead} variant="large" showCategory={false} sizes="(min-width: 1024px) 55vw, 100vw" />
        <ul className="divide-y divide-line lg:border-l lg:border-line lg:pl-10">
          {supporting.slice(0, 2).map((a) => (
            <li key={a.id} className="py-5 first:pt-0">
              <ArticleCard article={a} variant="horizontal" showCategory={false} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
