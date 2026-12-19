import type { Author, Category, Tag } from "../../types";

/*
 * Variation 2 — HOSPITALITY sample dataset.
 * Every hotel group, hotel, supplier, person and place is fictional and exists
 * only to demonstrate the layout. Replace via Supabase.
 */

const created = "2026-09-01T09:00:00.000Z";

const cat = (
  n: number,
  name: string,
  slug: string,
  description: string,
  seo_description: string,
): Category => ({
  id: `c1000000-0000-4000-8000-${String(n).padStart(12, "0")}`,
  name,
  slug,
  description,
  image: null,
  display_order: n,
  seo_title: `${name} — Hospitality`,
  seo_description,
  created_at: created,
});

export const categories: Category[] = [
  cat(1, "Hotel News", "hotel-news", "Deals, brands, groups and the business news shaping the hotel industry.", "Hotel industry news: management deals, brand launches, hotel groups and trading updates."),
  cat(2, "Openings & Development", "openings-development", "New hotels, conversions and the development pipeline.", "Hotel openings, conversions, construction and the development pipeline."),
  cat(3, "Design & Architecture", "design-architecture", "Lobbies, guestrooms, renovations and the ideas behind them.", "Hotel design and architecture: interiors, renovations, guestrooms and public spaces."),
  cat(4, "Hotel Technology", "hotel-technology", "PMS, guest-facing tech, data and the tools that run modern hotels.", "Hotel technology explained: property management systems, guest tech, data and automation."),
  cat(5, "Operations & Revenue", "operations-revenue", "Revenue management, staffing, housekeeping and guest experience.", "Hotel operations and revenue management: staffing, housekeeping, pricing and reviews."),
  cat(6, "Food & Beverage", "food-beverage", "Hotel restaurants, bars, breakfast and the F&B business.", "Hotel food and beverage: restaurants, bars, breakfast, menus and F&B profitability."),
  cat(7, "Sustainability", "sustainability", "Energy, water, waste and the practical path to lower-impact hotels.", "Sustainable hospitality: energy, water, waste, amenities and lower-carbon operations."),
  cat(8, "Leadership & Interviews", "leadership", "One-on-one interviews and opinion from the people who run hospitality.", "One-on-one interviews and opinion from hospitality leaders."),
];

const person = (n: number, name: string, slug: string, designation: string, biography: string): Author => ({
  id: `a1000000-0000-4000-8000-${String(n).padStart(12, "0")}`,
  name,
  slug,
  profile_image: `/images/authors/${slug}.webp`,
  designation,
  biography: `${biography} (Sample author profile.)`,
  social_links: {},
  created_at: created,
});

export const authors: Author[] = [
  person(1, "Amara Okafor", "amara-okafor", "Editor-in-Chief", "Amara leads Project Passion's editorial team and has covered the hotel industry for much of her career."),
  person(2, "Daniel Reyes", "daniel-reyes", "Development Editor", "Daniel covers hotel deals, development and the business of hospitality."),
  person(3, "Lucía Ferrante", "lucia-ferrante", "Design Editor", "Lucía writes about hotel interiors, architecture and the designers behind them."),
  person(4, "Tomás Lindqvist", "tomas-lindqvist", "Technology Editor", "Tomás explains hotel technology in plain English, from PMS migrations to guest apps."),
  person(5, "Grace Adeyemi", "grace-adeyemi", "Operations Correspondent", "Grace reports on revenue, staffing and the day-to-day running of hotels."),
  person(6, "Kenji Arata", "kenji-arata", "Food & Beverage Editor", "Kenji covers hotel restaurants, bars and the economics of F&B."),
];

const tagNames = [
  "Management Deals", "Brands", "Loyalty", "Openings", "Conversions", "Resorts", "Lobbies", "Renovation",
  "Guestrooms", "PMS", "Guest Experience", "Energy", "Revenue Management", "Housekeeping", "Staffing",
  "Reviews", "Restaurants", "Breakfast", "Bars", "Food Waste", "Water", "Amenities", "Interviews", "Careers",
  "Independent Hotels", "Guides",
];

export const tags: Tag[] = tagNames.map((name, i) => ({
  id: `e1000000-0000-4000-8000-${String(i + 1).padStart(12, "0")}`,
  name,
  slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
}));
