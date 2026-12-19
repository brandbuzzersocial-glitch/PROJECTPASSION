import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/common/PageHeader";
import { SearchResults } from "@/components/common/SearchResults";
import { getSearchDocuments } from "@/lib/content/article-service";
import { buildMetadata } from "@/lib/seo/metadata";

// Search result pages are a utility, not content: keep them out of search engines.
export const metadata: Metadata = buildMetadata({
  title: "Search",
  description: "Search Project Passion stories by headline, topic, section or author.",
  path: "/search",
  noIndex: true,
});

const SUGGESTIONS = ["Slow travel", "Small business", "Cities", "Privacy", "Books", "Routines"];

export default async function SearchPage() {
  const documents = await getSearchDocuments();
  return (
    <div className="container-page max-w-4xl">
      <PageHeader title="Search" breadcrumbs={[{ name: "Search", href: "/search" }]} className="border-b-0 pb-0" />
      {/* Results render in the browser; reserving height keeps the footer from jumping (CLS). */}
      <div className="min-h-[85vh]">
        <Suspense fallback={<div className="mt-8 h-16 border-b-2 border-ink" aria-hidden="true" />}>
          <SearchResults documents={documents} suggestions={SUGGESTIONS} />
        </Suspense>
      </div>
    </div>
  );
}
