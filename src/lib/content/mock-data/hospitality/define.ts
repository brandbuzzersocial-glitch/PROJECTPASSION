import { createArticleFactory } from "../define";
import { authors, categories } from "./taxonomy";

/** Builder for the Variation 2 (hospitality) sample dataset. */
export const defineArticle = createArticleFactory({ categories, authors, idPrefix: "0b000000" });
