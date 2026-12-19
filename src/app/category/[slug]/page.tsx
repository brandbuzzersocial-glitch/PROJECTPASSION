import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryView } from "@/components/sections/CategoryView";
import { getSectionBySlug, getSectionCategories } from "@/lib/content/category-service";
import { categoryMetadata } from "@/lib/seo/metadata";
import { PLACEHOLDER_PARAM } from "@/lib/routing";

export const ensureStatic = "navigation";

export async function generateStaticParams() {
  const categories = await getSectionCategories();
  return categories.length > 0 ? categories.map((c) => ({ slug: c.slug })) : [{ slug: PLACEHOLDER_PARAM }];
}

export async function generateMetadata({ params }: PageProps<"/category/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const category = await getSectionBySlug(slug);
  return category ? categoryMetadata(category) : { title: "Section not found", robots: { index: false } };
}

export default async function CategoryPage({ params }: PageProps<"/category/[slug]">) {
  const { slug } = await params;
  const category = await getSectionBySlug(slug);
  if (!category) notFound();
  return <CategoryView category={category} page={1} />;
}
