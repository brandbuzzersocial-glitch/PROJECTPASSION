import "server-only";
import { getContentSnapshot } from "./content-store";
import type { Author } from "./types";

export async function getAuthors(): Promise<Author[]> {
  const { authors } = await getContentSnapshot();
  return authors;
}

export async function getAuthorBySlug(slug: string): Promise<Author | null> {
  const { authors } = await getContentSnapshot();
  return authors.find((a) => a.slug === slug) ?? null;
}
