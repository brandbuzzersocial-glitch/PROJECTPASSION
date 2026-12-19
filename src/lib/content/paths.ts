import type { Category, ProjectType } from "./types";

/** The Blueprint is stored as a category but lives at its own address, outside "What's Up". */
export const BLUEPRINT_SLUG = "blueprint";

export const isBlueprint = (category: Pick<Category, "slug">) => category.slug === BLUEPRINT_SLUG;

/** Public address of a category's page. */
export function categoryPath(category: Pick<Category, "slug">): string {
  return isBlueprint(category) ? "/blueprint" : `/category/${category.slug}`;
}

export const blueprintPages: Record<ProjectType, { path: string; label: string; title: string; description: string }> = {
  restaurant: {
    path: "/blueprint/restaurants",
    label: "Restaurant projects",
    title: "Restaurant projects",
    description: "The architects and interior designers behind restaurant projects, in their own words.",
  },
  hotel: {
    path: "/blueprint/hotels",
    label: "Hotel projects",
    title: "Hotel projects",
    description: "The architects and interior designers behind hotel projects, in their own words.",
  },
};
