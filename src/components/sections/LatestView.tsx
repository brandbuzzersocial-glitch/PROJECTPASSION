import { PageHeader } from "@/components/common/PageHeader";
import { ArticleGrid } from "@/components/articles/ArticleGrid";
import { Pagination } from "@/components/common/Pagination";
import { getLatestPage } from "@/lib/content/article-service";
import { ui } from "@/config/site";

/** Shared by /latest and /latest/page/[page]. */
export async function LatestView({ page }: { page: number }) {
  const listing = await getLatestPage(page);
  return (
    <div className="container-page">
      <PageHeader
        title={ui.latest}
        kicker={page > 1 ? `Page ${page} of ${listing.totalPages}` : ui.latestKicker}
        description="Everything we've published, most recent first."
        breadcrumbs={[{ name: ui.latest, href: "/latest" }, ...(page > 1 ? [{ name: `Page ${page}`, href: `/latest/page/${page}` }] : [])]}
      />
      <div className="mt-12">
        <ArticleGrid articles={listing.items} priorityCount={page === 1 ? 3 : 0} />
        <Pagination page={listing.page} totalPages={listing.totalPages} basePath="/latest" />
      </div>
    </div>
  );
}
