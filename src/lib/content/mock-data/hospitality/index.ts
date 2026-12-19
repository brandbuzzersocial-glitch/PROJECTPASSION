import type { Article } from "../../types";
import { defineArticle } from "./define";
import { articlesA } from "./articles-a";
import { articlesB } from "./articles-b";

export { authors, categories, tags } from "./taxonomy";

/** Unpublished record — proves drafts never appear publicly in this dataset either. */
const unpublished: Article[] = [
  defineArticle({
    slug: "draft-hotel-awards-shortlist",
    title: "DRAFT — Hotel awards shortlist",
    excerpt: "Unpublished draft used to test status filtering.",
    type: "news",
    category: "hotel-news",
    author: "amara-okafor",
    publishedAt: null,
    views: 0,
    tags: ["brands"],
    imageAlt: "",
    status: "draft",
    content: "This draft must never be publicly visible.",
  }),
];

export const articles: Article[] = [...articlesA, ...articlesB, ...unpublished];
