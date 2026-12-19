import type { Article } from "../types";
import { defineArticle } from "./define";
import { featureArticles } from "./articles-features";
import { lifestyleArticles } from "./articles-lifestyle";
import { cultureAndTechnology } from "./articles-culture-technology";
import { travelArticles } from "./articles-travel";
import { blueprintArticles } from "./articles-blueprint";

export { authors, categories, tags } from "./taxonomy";

/**
 * Unpublished records. They exist to prove that the service layer never exposes
 * drafts or scheduled articles publicly — they must not appear anywhere on the site.
 */
const unpublished: Article[] = [
  defineArticle({
    slug: "draft-holiday-gift-guide",
    title: "DRAFT — Holiday gift guide",
    excerpt: "Unpublished draft used to test status filtering.",
    type: "guide",
    category: "lifestyle",
    author: "amara-okafor",
    publishedAt: null,
    views: 0,
    tags: ["guides"],
    imageAlt: "",
    status: "draft",
    content: "This draft must never be publicly visible.",
  }),
  defineArticle({
    slug: "scheduled-year-ahead-preview",
    title: "SCHEDULED — The year ahead",
    excerpt: "Scheduled article used to test publication-date filtering.",
    type: "feature",
    category: "features",
    author: "amara-okafor",
    publishedAt: "2099-01-05T06:00:00.000Z",
    views: 0,
    tags: ["media"],
    imageAlt: "",
    status: "scheduled",
    content: "This scheduled article must never be publicly visible before its publication date.",
  }),
];

export const articles: Article[] = [
  ...featureArticles,
  ...lifestyleArticles,
  ...cultureAndTechnology,
  ...travelArticles,
  ...blueprintArticles,
  ...unpublished,
];
