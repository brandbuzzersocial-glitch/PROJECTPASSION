import type { Category } from "@/lib/content/types";
import { PageHeader } from "@/components/common/PageHeader";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { ArticleGrid } from "@/components/articles/ArticleGrid";
import { Pagination } from "@/components/common/Pagination";
import { SectionHeading } from "@/components/common/SectionHeading";
import { MostRead } from "./MostRead";
import { getArticlesByCategory, getCategoryPage } from "@/lib/content/article-service";
import { categoryPath } from "@/lib/content/paths";

/** Shared by /category/[slug] and /category/[slug]/page/[page]. */
export async function CategoryView({ category, page }: { category: Category; page: number }) {
  const all = await getArticlesByCategory(category.slug);
  const [lead] = all;
  const popular = [...all].sort((a, b) => b.view_count - a.view_count).slice(0, 5);
  // Page 1 shows the lead story large; the paginated grid continues from the next one.
  const listing = await getCategoryPage(category.slug, page);
  const items = page === 1 ? listing.items.filter((a) => a.id !== lead?.id) : listing.items;
  const basePath = categoryPath(category);

  return (
    <div className="container-page">
      <PageHeader
        title={category.name}
        kicker={page > 1 ? `Page ${page} of ${listing.totalPages}` : "Section"}
        description={category.description}
        breadcrumbs={[{ name: category.name, href: basePath }, ...(page > 1 ? [{ name: `Page ${page}`, href: `${basePath}/page/${page}` }] : [])]}
      />

      {page === 1 && lead && (
        <section aria-label={`Featured in ${category.name}`} className="grid gap-10 border-b border-line py-10 lg:grid-cols-[minmax(0,1fr)_20rem] xl:grid-cols-[minmax(0,1fr)_22rem]">
          <ArticleCard article={lead} variant="split" headingLevel="h2" priority showCategory={false} sizes="(min-width: 1024px) 40vw, 100vw" />
          {popular.length > 1 && (
            <aside className="lg:border-l lg:border-line lg:pl-10">
              <MostRead articles={popular} className="border-t-0 pt-0" />
            </aside>
          )}
        </section>
      )}

      <section aria-labelledby="category-latest" className="mt-12">
        <SectionHeading id="category-latest" title={`Latest in ${category.name}`} />
        <ArticleGrid articles={items} emptyMessage={`More ${category.name.toLowerCase()} stories are on the way.`} />
        <Pagination page={listing.page} totalPages={listing.totalPages} basePath={basePath} />
      </section>
    </div>
  );
}
