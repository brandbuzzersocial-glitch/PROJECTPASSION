import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { CategoryView } from "@/components/sections/CategoryView";
import { getSectionBySlug, getSectionCategories } from "@/lib/content/category-service";
import { getCategoryPage } from "@/lib/content/article-service";
import { categoryMetadata } from "@/lib/seo/metadata";
import { PLACEHOLDER_PARAM, parsePageParam } from "@/lib/routing";

export const ensureStatic = "navigation";

export async function generateStaticParams() {
  const categories = await getSectionCategories();
  const params: { slug: string; page: string }[] = [];
  for (const c of categories) {
    const { totalPages } = await getCategoryPage(c.slug, 1);
    for (let p = 2; p <= totalPages; p++) params.push({ slug: c.slug, page: String(p) });
  }
  return params.length > 0 ? params : [{ slug: PLACEHOLDER_PARAM, page: "2" }];
}

async function resolve(params: PageProps<"/category/[slug]/page/[page]">["params"]) {
  const { slug, page: raw } = await params;
  const page = parsePageParam(raw);
  const category = await getSectionBySlug(slug);
  if (!category) return null;
  if (raw === "1") permanentRedirect(`/category/${slug}`);
  if (!page) return null;
  const { totalPages } = await getCategoryPage(slug, page);
  return page <= totalPages ? { category, page } : null;
}

export async function generateMetadata({ params }: PageProps<"/category/[slug]/page/[page]">): Promise<Metadata> {
  const resolved = await resolve(params);
  return resolved ? categoryMetadata(resolved.category, resolved.page) : { title: "Page not found", robots: { index: false } };
}

export default async function CategoryPaginatedPage({ params }: PageProps<"/category/[slug]/page/[page]">) {
  const resolved = await resolve(params);
  if (!resolved) notFound();
  return <CategoryView category={resolved.category} page={resolved.page} />;
}
