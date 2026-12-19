import type { SearchDocument } from "./types";

/**
 * Local search over the article index. Every query term must match somewhere;
 * matches in the title count most, then tags/category/author, then excerpt, then body.
 *
 * Phase 2: replace the call site with a request to a route handler backed by
 * Postgres full-text search (articles.search_vector + websearch_to_tsquery).
 */

const normalise = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^\p{L}\p{N}\s-]/gu, " ");

export interface SearchResult extends SearchDocument {
  score: number;
}

export function searchDocuments(docs: SearchDocument[], query: string, limit = 50): SearchResult[] {
  const terms = normalise(query)
    .split(/\s+/)
    .filter((t) => t.length > 1);
  if (terms.length === 0) return [];

  const results: SearchResult[] = [];
  for (const doc of docs) {
    const fields = {
      title: normalise(doc.title),
      meta: normalise([doc.category, doc.author, ...doc.tags].join(" ")),
      excerpt: normalise(doc.excerpt),
      body: normalise(doc.body),
    };
    let score = 0;
    let allMatched = true;
    for (const term of terms) {
      let termScore = 0;
      if (fields.title.includes(term)) termScore += 10;
      if (fields.meta.includes(term)) termScore += 6;
      if (fields.excerpt.includes(term)) termScore += 4;
      if (fields.body.includes(term)) termScore += 1;
      if (termScore === 0) {
        allMatched = false;
        break;
      }
      score += termScore;
    }
    if (!allMatched) continue;
    if (fields.title.includes(normalise(query).trim())) score += 15; // whole-phrase bonus
    results.push({ ...doc, score });
  }
  return results
    .sort((a, b) => b.score - a.score || b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, limit);
}
