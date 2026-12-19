/**
 * Site-wide configuration. Everything brand- or deployment-specific lives here
 * so it can be edited without touching components.
 */

/**
 * Design variation, chosen at build time with NEXT_PUBLIC_DESIGN_VARIANT.
 *  - "editorial" (Variation 1, default): monochrome, centred masthead, Skift/BBC-inspired.
 *  - "magazine"  (Variation 2): hospitality-industry edition in a navy & orange trade-magazine
 *    style inspired by HOTELS Magazine — hospitality content plus openings tracker, people moves,
 *    suppliers guide, events, magazine archive and careers.
 * Deploy each variation separately (e.g. two Vercel projects) for side-by-side review.
 */
export type DesignVariant = "editorial" | "magazine";
export const designVariant: DesignVariant =
  process.env.NEXT_PUBLIC_DESIGN_VARIANT === "magazine" ? "magazine" : "editorial";

export type SocialPlatform = (typeof siteConfig.social)[number]["platform"];

/**
 * On-screen names for the menu and page headings (Variation 1, approved sitemap).
 * Plain-language names are kept in page descriptions and metadata for search engines.
 */
export const labels = {
  freshGroup: "Fresh Off the Press",
  latest: "Latest stories",
  trending: "Buzzing Now",
  whatsUp: "What's Up",
  blueprint: "The Blueprint",
  meGroup: "Hi, It's Me",
  about: "About me",
  contact: "Contact",
  newsletter: "Mail Call",
} as const;

export interface MenuLink {
  label: string;
  href: string;
  description?: string;
}
export interface MenuGroup {
  label: string;
  items: MenuLink[];
}
export type MenuItem = MenuLink | MenuGroup;
export const isMenuGroup = (item: MenuItem): item is MenuGroup => "items" in item;

/**
 * The top menu (header, sticky bar and mobile menu). "What's Up" is filled from
 * the category service, so sections can be added or renamed in the CMS.
 */
export function buildMainMenu(sections: { name: string; href: string }[]): MenuItem[] {
  return [
    { label: "Home", href: "/" },
    {
      label: labels.freshGroup,
      items: [
        { label: labels.latest, href: "/latest", description: "Everything, newest first" },
        { label: labels.trending, href: "/trending", description: "What readers love right now" },
      ],
    },
    { label: labels.whatsUp, items: sections.map((s) => ({ label: s.name, href: s.href })) },
    {
      label: labels.blueprint,
      items: [
        { label: "Interviews", href: "/blueprint", description: "Architects and interior designers" },
        { label: "Restaurant projects", href: "/blueprint/restaurants" },
        { label: "Hotel projects", href: "/blueprint/hotels" },
      ],
    },
    {
      label: labels.meGroup,
      items: [
        { label: labels.about, href: "/about" },
        { label: labels.contact, href: "/contact" },
      ],
    },
    { label: labels.newsletter, href: "/newsletter" },
  ];
}

/** Variation 1 is written by one author ("About me", first-person copy). Variation 2 keeps a newsroom voice. */
export const singleAuthor = designVariant !== "magazine";

/** Headings shared by both variations: creative names in Variation 1, plain names in Variation 2. */
export const ui = singleAuthor
  ? { trending: labels.trending, trendingKicker: "Trending right now", latest: labels.freshGroup, latestKicker: "Latest stories" }
  : { trending: "Trending", trendingKicker: "Right now", latest: "Latest stories", latestKicker: "Newest first" };

export const footerNav = {
  publication: [
    { label: singleAuthor ? "About me" : "About us", href: "/about" },
    { label: singleAuthor ? "Contact" : "Contact us", href: "/contact" },
    { label: "Latest stories", href: "/latest" },
    { label: "Trending", href: "/trending" },
    { label: "Search", href: "/search" },
  ],
  policies: [
    { label: "Editorial policy", href: "/editorial-policy" },
    { label: "Privacy policy", href: "/privacy-policy" },
    { label: "Terms & conditions", href: "/terms-and-conditions" },
  ],
} as const;

const isHospitality = designVariant === "magazine";

export const siteConfig = {
  name: "Project Passion",
  shortName: "Project Passion",
  tagline: isHospitality ? "Passion for hospitality." : "Stories worth caring about.",
  description: isHospitality
    ? "Project Passion is a digital publication for the hospitality industry: hotel news, openings, design, technology, operations, food and beverage, and the people who make hospitality work."
    : "Project Passion is an independent, single-author publication: long reads, everyday ideas, culture, travel and technology, plus The Blueprint, interviews with the architects and interior designers behind restaurants and hotels.",
  /** Set NEXT_PUBLIC_SITE_URL in production. Used for canonical URLs, sitemap and structured data. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  locale: "en_GB",
  language: "en",
  /** Shown in the utility bar. Set to null to hide. */
  edition: isHospitality ? "Hospitality Edition" : "International Edition",
  /**
   * While true, a notice tells readers that articles, authors and events are
   * fictional sample content. Switch off once real content is published.
   */
  demoContent: true,
  contactEmail: "hello@example.com", // TODO: replace with the real editorial address
  logo: {
    dark: { src: "/brand/logo-black.png", width: 1600, height: 400 },
    light: { src: "/brand/logo-white.png", width: 1600, height: 400 },
  },
  ogImage: { src: "/brand/og-default.png", width: 1200, height: 630 },
  /**
   * TODO before launch: replace with Project Passion's own profile URLs.
   * Links currently point to each platform's home page as placeholders.
   * Remove an entry to hide its icon everywhere.
   */
  social: [
    { platform: "instagram", label: "Instagram", href: "https://www.instagram.com/" },
    { platform: "x", label: "X", href: "https://x.com/" },
    { platform: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/" },
    { platform: "facebook", label: "Facebook", href: "https://www.facebook.com/" },
    { platform: "youtube", label: "YouTube", href: "https://www.youtube.com/" },
  ] as const,
  /** Optional X/Twitter handle for card metadata, e.g. "@projectpassion". */
  twitterHandle: null as string | null,
  articlesPerPage: 9,
} as const;

/** Variation 2 (hospitality) feature navigation: industry resources beyond the news sections. */
export const hospitalityNav = [
  { label: "Magazine", href: "/magazine" },
  { label: "Events & Webinars", href: "/events" },
  { label: "Openings Tracker", href: "/openings" },
  { label: "People Moves", href: "/people" },
  { label: "Suppliers Guide", href: "/suppliers" },
  { label: "Careers", href: "/careers" },
] as const;
