/*
 * Sample dataset selector. Variation 1 (editorial) uses the general-interest
 * dataset; Variation 2 (magazine) uses the hospitality-industry dataset.
 * Both are fictional sample content.
 */
import { designVariant } from "../../../config/site";
import * as editorial from "./editorial";
import * as hospitality from "./hospitality";

const dataset = designVariant === "magazine" ? hospitality : editorial;

export const articles = dataset.articles;
export const categories = dataset.categories;
export const authors = dataset.authors;
export const tags = dataset.tags;
