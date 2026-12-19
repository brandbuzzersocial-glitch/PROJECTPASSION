import "server-only";
import { getContentSnapshot } from "./content-store";
import type { Category } from "./types";
import { isBlueprint } from "./paths";

export async function getCategories(): Promise<Category[]> {
  const { categories } = await getContentSnapshot();
  return categories;
}

/** Categories that currently have at least one published article. */
export async function getActiveCategories(): Promise<Category[]> {
  const { categories, articles } = await getContentSnapshot();
  const used = new Set(articles.map((a) => a.category_id));
  return categories.filter((c) => used.has(c.id));
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const { categories } = await getContentSnapshot();
  return categories.find((c) => c.slug === slug) ?? null;
}

/** "What's Up" sections: every active category except The Blueprint, in menu order. */
export async function getSectionCategories(): Promise<Category[]> {
  return (await getActiveCategories()).filter((c) => !isBlueprint(c));
}

/** A section by slug, for /category/[slug]. The Blueprint has its own pages, so it is not a section. */
export async function getSectionBySlug(slug: string): Promise<Category | null> {
  const category = await getCategoryBySlug(slug);
  return category && !isBlueprint(category) ? category : null;
}
