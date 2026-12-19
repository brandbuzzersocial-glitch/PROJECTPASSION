import type { Metadata } from "next";
import { TrendingBar } from "@/components/layout/TrendingBar";
import { HeroSection } from "@/components/sections/HeroSection";
import { LatestStories } from "@/components/sections/LatestStories";
import { EditorsPicks } from "@/components/sections/EditorsPicks";
import { CategorySection } from "@/components/sections/CategorySection";
import { NewsletterSection } from "@/components/sections/NewsletterSection";
import {
  getArticlesByCategory,
  getEditorsPicks,
  getFeaturedArticles,
  getLatestArticles,
  getMostRead,
  getTrendingArticles,
} from "@/lib/content/article-service";
import { getSectionCategories } from "@/lib/content/category-service";
import { buildMetadata } from "@/lib/seo/metadata";
import { designVariant, siteConfig } from "@/config/site";
import { HomeMagazine } from "@/components/variant-magazine/HomeMagazine";

export const metadata: Metadata = {
  ...buildMetadata({
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    path: "/",
  }),
  title: { absolute: `${siteConfig.name} — ${siteConfig.tagline}` },
};

export default async function HomePage() {
  if (designVariant === "magazine") return <HomeMagazine />;
  const [hero, trending, mostRead, categories] = await Promise.all([
    getFeaturedArticles(3),
    getTrendingArticles(8),
    getMostRead(5),
    getSectionCategories(),
  ]);
  const heroIds = hero.map((a) => a.id);
  const alsoToday = await getLatestArticles(2, heroIds);
  const aboveFold = [...heroIds, ...alsoToday.map((a) => a.id)];
  const latest = await getLatestArticles(7, aboveFold);
  const picks = await getEditorsPicks(4, [...aboveFold, ...latest.map((a) => a.id)]);

  // Category blocks skip the top stories so the lead of each block is fresh.
  const sections = await Promise.all(
    categories.map(async (category) => ({
      category,
      articles: (await getArticlesByCategory(category.slug)).filter((a) => !heroIds.includes(a.id)).slice(0, 3),
    })),
  );
  const fullSections = sections.slice(0, 3);
  const compactSections = sections.slice(3);

  return (
    <>
      <h1 className="sr-only">{siteConfig.name}: stories worth caring about</h1>
      <TrendingBar articles={trending} />
      <HeroSection articles={hero} alsoToday={alsoToday} />
      <LatestStories articles={latest} mostRead={mostRead} />
      <EditorsPicks articles={picks} />
      {fullSections.map(({ category, articles }) => (
        <CategorySection key={category.id} category={category} articles={articles} />
      ))}
      {compactSections.length > 0 && (
        <div className="container-page mt-16 grid gap-x-10 gap-y-16 md:grid-cols-2">
          {compactSections.map(({ category, articles }) => (
            <CategorySection key={category.id} category={category} articles={articles} layout="compact" />
          ))}
        </div>
      )}
      <NewsletterSection className="mt-20 -mb-24" />
    </>
  );
}
