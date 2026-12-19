import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/common/PageHeader";
import { ArticleMeta, CategoryLabel } from "@/components/articles/ArticleMeta";
import { ArticleGrid } from "@/components/articles/ArticleGrid";
import { SectionHeading } from "@/components/common/SectionHeading";
import { getMostRead, getTrendingArticles } from "@/lib/content/article-service";
import { buildMetadata } from "@/lib/seo/metadata";
import { ui } from "@/config/site";

export const metadata: Metadata = buildMetadata({
  title: ui.trending === "Trending" ? "Trending" : `${ui.trending}: trending stories`,
  description: "The Project Passion stories readers are talking about right now.",
  path: "/trending",
});

export default async function TrendingPage() {
  const [trending, mostRead] = await Promise.all([getTrendingArticles(10), getMostRead(8)]);
  const trendingIds = new Set(trending.map((a) => a.id));
  const alsoPopular = mostRead.filter((a) => !trendingIds.has(a.id)).slice(0, 4);

  return (
    <div className="container-page">
      <PageHeader
        title={ui.trending}
        kicker={ui.trendingKicker}
        description="The stories readers are talking about, ranked by readership."
        breadcrumbs={[{ name: ui.trending, href: "/trending" }]}
      />
      <ol className="mt-10 divide-y divide-line">
        {trending.map((a, i) => (
          <li key={a.id} className="group grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4 py-7 sm:grid-cols-[4rem_minmax(0,1fr)_12rem] sm:gap-6 lg:grid-cols-[5rem_minmax(0,1fr)_16rem]">
            <span aria-hidden="true" className="font-serif text-5xl font-light leading-none text-accent tabular-nums sm:text-6xl">
              {i + 1}
            </span>
            <div className="min-w-0">
              <CategoryLabel article={a} />
              <h2 className="headline mt-2 text-2xl leading-tight text-ink sm:text-[1.75rem]">
                <Link href={`/articles/${a.slug}`} className="link-underline">
                  <span className="sr-only">Number {i + 1}: </span>
                  {a.title}
                </Link>
              </h2>
              <p className="mt-2 line-clamp-2 text-muted">{a.excerpt}</p>
              <ArticleMeta article={a} className="mt-3" />
            </div>
            <Link href={`/articles/${a.slug}`} tabIndex={-1} aria-hidden="true" className="col-start-2 block overflow-hidden bg-paper-deep sm:col-start-auto">
              <Image
                src={a.featured_image}
                alt=""
                width={a.featured_image_width}
                height={a.featured_image_height}
                sizes="(min-width: 1024px) 256px, (min-width: 640px) 192px, 80vw"
                preload={i < 2}
                className="aspect-[16/10] h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </Link>
          </li>
        ))}
      </ol>
      {alsoPopular.length > 0 && (
        <section aria-labelledby="also-popular" className="mt-16">
          <SectionHeading id="also-popular" title="Also popular this week" />
          <ArticleGrid articles={alsoPopular} columns={4} />
        </section>
      )}
    </div>
  );
}
