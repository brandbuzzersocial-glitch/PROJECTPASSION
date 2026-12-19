import type { ContentRepository } from "./repository";
import { articles, authors, categories, tags } from "./mock-data";

/** Local sample data. Returns copies so callers can never mutate the source. */
export const mockRepository: ContentRepository = {
  async listArticles() {
    return articles.map((a) => ({ ...a, tags: [...a.tags] }));
  },
  async listCategories() {
    return categories.map((c) => ({ ...c }));
  },
  async listAuthors() {
    return authors.map((a) => ({ ...a, social_links: { ...a.social_links } }));
  },
  async listTags() {
    return tags.map((t) => ({ ...t }));
  },
};
