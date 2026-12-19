import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/common/PageHeader";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { ArticleGrid } from "@/components/articles/ArticleGrid";
import { SectionHeading } from "@/components/common/SectionHeading";
import { getBlueprintArticles } from "@/lib/content/article-service";
import { getCategoryBySlug } from "@/lib/content/category-service";
import { BLUEPRINT_SLUG, blueprintPages } from "@/lib/content/paths";
import type { ProjectType } from "@/lib/content/types";
import { cn } from "@/lib/utils";

const tabs = [
  { key: "all", label: "All interviews", href: "/blueprint" },
  { key: "restaurant", label: blueprintPages.restaurant.label, href: blueprintPages.restaurant.path },
  { key: "hotel", label: blueprintPages.hotel.label, href: blueprintPages.hotel.path },
] as const;

/** Shared by /blueprint, /blueprint/restaurants and /blueprint/hotels. */
export async function BlueprintView({ projectType }: { projectType?: ProjectType }) {
  const category = await getCategoryBySlug(BLUEPRINT_SLUG);
  if (!category) notFound();
  const articles = await getBlueprintArticles(projectType);
  const [lead, ...rest] = articles;
  const sub = projectType ? blueprintPages[projectType] : null;
  const current = projectType ?? "all";

  return (
    <div className="container-page">
      <PageHeader
        title={sub ? sub.title : category.name}
        kicker={sub ? category.name : "Interviews with architects and interior designers"}
        description={sub ? sub.description : category.description}
        breadcrumbs={[{ name: category.name, href: "/blueprint" }, ...(sub ? [{ name: sub.title, href: sub.path }] : [])]}
      >
        <nav aria-label="The Blueprint" className="mt-8">
          <ul className="scrollbar-none -mx-1 flex gap-2 overflow-x-auto">
            {tabs.map((t) => (
              <li key={t.key}>
                <Link
                  href={t.href}
                  aria-current={t.key === current ? "page" : undefined}
                  className={cn(
                    "kicker inline-flex whitespace-nowrap rounded-full border px-4 py-2.5 transition-colors",
                    t.key === current ? "border-ink bg-ink text-paper" : "border-line text-ink-soft hover:border-ink hover:text-ink",
                  )}
                >
                  {t.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </PageHeader>

      {lead && (
        <section aria-label="Lead interview" className="border-b border-line py-10">
          <ArticleCard article={lead} variant="split" headingLevel="h2" priority showCategory={false} sizes="(min-width: 1024px) 50vw, 100vw" />
        </section>
      )}

      <section aria-labelledby="blueprint-more" className="mt-12">
        <SectionHeading id="blueprint-more" title={sub ? `More ${sub.title.toLowerCase()}` : "More interviews"} />
        <ArticleGrid articles={rest} emptyMessage="More interviews are on the way." />
      </section>
    </div>
  );
}
