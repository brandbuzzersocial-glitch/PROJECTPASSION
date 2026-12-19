import type { Author, Category, Tag } from "../types";

/*
 * SAMPLE DATA — every author, organisation, place and event in the mock data is
 * fictional and exists only to demonstrate the layout. Replace via Supabase.
 */

const created = "2026-09-01T09:00:00.000Z";

/** Display order = menu order. Names are the on-screen labels; seo_title carries the plain-language name. */
export const categories: Category[] = [
  {
    id: "c0000000-0000-4000-8000-000000000002",
    name: "Story Time",
    slug: "features",
    description: "Long reads, portraits and interviews about the people and places doing things differently.",
    image: null,
    display_order: 1,
    seo_title: "Story Time: features and long reads",
    seo_description: "In-depth features, interviews and long reads from Project Passion.",
    created_at: created,
  },
  {
    id: "c0000000-0000-4000-8000-000000000003",
    name: "Daily Dose",
    slug: "lifestyle",
    description: "Practical ideas for living well: home, food, routines and the small things that make a day better.",
    image: null,
    display_order: 2,
    seo_title: "Daily Dose: lifestyle",
    seo_description: "Practical lifestyle ideas on home, routines, food and wellbeing.",
    created_at: created,
  },
  {
    id: "c0000000-0000-4000-8000-000000000005",
    name: "Vibe Check",
    slug: "culture",
    description: "Books, film, music and the arts, with a focus on the people who make culture happen locally.",
    image: null,
    display_order: 3,
    seo_title: "Vibe Check: arts and culture",
    seo_description: "Arts and culture: books, film, music, festivals and the people behind them.",
    created_at: created,
  },
  {
    id: "c0000000-0000-4000-8000-000000000007",
    name: "Detour Diaries",
    slug: "travel",
    description: "Slow travel, practical planning and the pleasure of arriving somewhere new.",
    image: null,
    display_order: 4,
    seo_title: "Detour Diaries: travel",
    seo_description: "Travel stories, slow-travel ideas and practical planning advice.",
    created_at: created,
  },
  {
    id: "c0000000-0000-4000-8000-000000000006",
    name: "Geek Speak",
    slug: "technology",
    description: "Technology explained plainly, with an eye on how it changes everyday life.",
    image: null,
    display_order: 5,
    seo_title: "Geek Speak: technology",
    seo_description: "Plain-English technology explainers, guides and analysis.",
    created_at: created,
  },
  {
    id: "c0000000-0000-4000-8000-000000000009",
    name: "The Blueprint",
    slug: "blueprint",
    description: "Dedicated to the architects and interior designers who turn restaurant and hotel visions into reality: interviews and project stories for industry readers.",
    image: null,
    display_order: 6,
    seo_title: "The Blueprint: interviews with architects and interior designers",
    seo_description: "Interviews with the architects and interior designers behind restaurant and hotel projects.",
    created_at: created,
  },
];

/**
 * Project Passion is a single-author publication: one author record, used for
 * every story, the author page and the "About me" page.
 */
export const authors: Author[] = [
  {
    id: "a0000000-0000-4000-8000-000000000001",
    name: "Amara Okafor",
    slug: "amara-okafor",
    profile_image: "/images/authors/amara-okafor.webp",
    designation: "Founder & Writer",
    biography:
      "Amara writes every story on Project Passion: long reads, lifestyle ideas, culture, travel, technology, and The Blueprint's conversations with architects and interior designers. (Sample author profile.)",
    social_links: {},
    created_at: created,
  },
];

const tagNames = [
  "Cities",
  "Local Government",
  "Transport",
  "Craft",
  "Work",
  "Small Business",
  "Books",
  "Film",
  "Arts",
  "Privacy",
  "Security",
  "Digital Wellbeing",
  "Slow Travel",
  "Packing",
  "Home",
  "Food",
  "Routines",
  "Founders",
  "Hospitality",
  "Media",
  "Environment",
  "Libraries",
  "Interviews",
  "Guides",
  "Architecture",
  "Interior Design",
  "Restaurants",
  "Hotels",
];

export const tags: Tag[] = tagNames.map((name, i) => ({
  id: `e0000000-0000-4000-8000-${String(i + 1).padStart(12, "0")}`,
  name,
  slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
}));
