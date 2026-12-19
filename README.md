# Project Passion

A premium, SEO-first digital publication built with Next.js. Phase 1 is a complete,
production-quality frontend running on local sample content, built behind a content
service layer so Supabase can be connected in Phase 2 without touching the UI.

> **Sample content:** every article, author, place and organisation in `src/lib/content/mock-data`
> is fictional. A site-wide notice says so while `siteConfig.demoContent` is `true`.

---

## Technology stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Cache Components, Partial Prefetching, Turbopack) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 with design tokens in `src/app/globals.css` |
| Icons | Lucide; brand glyphs from Simple Icons (CC0) |
| Fonts | Newsreader + Inter Tight, self-hosted via `next/font/local` (SIL OFL) |
| Backend (Phase 2) | Supabase: Postgres, Auth, Storage, Row Level Security |
| Hosting | Vercel |
| Analytics | Google Analytics 4 (optional, env-driven, consent-mode default-denied) |

Deliberately **not** included: Framer Motion (CSS transitions cover every animation
used), and shadcn/ui (the handful of primitives needed are small and custom).
Both can be added later without restructuring.

---

## Getting started

Requires Node.js 20.9+ (22 LTS recommended).

```bash
npm install
cp .env.example .env.local   # optional for local dev — no Supabase needed
npm run dev                  # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build (type-checks and prerenders every page) |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint (Next.js core-web-vitals + TypeScript rules) |
| `npm run typecheck` | TypeScript only |
| `npm run seed:export` | Regenerate `supabase/seed.sql` from the sample data |
| `python3 scripts/generate-sample-art.py` | Regenerate the sample artwork |

---

## Design variations

The site ships with two complete visual designs, chosen by one setting:

| | Variation 1 — Editorial (default) | Variation 2 — Magazine |
| --- | --- | --- |
| Inspiration | Skift / BBC News | HOTELS Magazine (hotelsmag.com) |
| Look | Monochrome ink-on-paper, red accent | Deep navy + burnt orange |
| Headlines | Newsreader (serif) | Montserrat (geometric sans), serif text |
| Header | Centred masthead, utility bar, trending ticker | Logo left + ad space, divided section bar |
| Homepage | Lead story, latest + most read, category blocks | Lead + numbered Top Picks + sidebar, 2-column Latest News, ad spaces, 4-up section rows |
| Footer | Black | Navy, with newsletter banner |
| Content | Single-author publication, approved site structure (see below) | **Hospitality-industry** sample stories (hotel news, openings, design, technology, operations, F&B, sustainability, leadership) |
| Extra features | — | Openings tracker, People moves, Suppliers guide (+ "list your company"), Events & webinars (+ add to calendar), Magazine archive & issue pages, Careers board |

```bash
npm run dev        # Variation 1
npm run dev:v2     # Variation 2
npm run build:v2   # production build of Variation 2
```

Or set `NEXT_PUBLIC_DESIGN_VARIANT=magazine` in the environment (e.g. on Vercel). To show the
client both, deploy the repository twice as two Vercel projects, one with each value.
### Variation 1 site structure (approved sitemap, December 2026)

Variation 1 is a **single-author** publication. The top menu, on every page:

| Menu | Drop-down pages | Address |
| --- | --- | --- |
| Home | — | `/` |
| Fresh Off the Press ▾ | Latest stories · Buzzing Now (trending) | `/latest` · `/trending` |
| What's Up ▾ | Story Time (Features) · Daily Dose (Lifestyle) · Vibe Check (Culture) · Detour Diaries (Travel) · Geek Speak (Technology) | `/category/features` … `/category/technology` |
| The Blueprint ▾ | Interviews · Restaurant projects · Hotel projects | `/blueprint` · `/blueprint/restaurants` · `/blueprint/hotels` |
| Hi, It's Me ▾ | About me · Contact | `/about` · `/contact` |
| Mail Call | Newsletter sign-up | `/newsletter` |

- **Section names** are the categories' `name` in the CMS; the plain-language name stays in `seo_title` for search engines.
  "What's Up" lists every category except The Blueprint, in `display_order`.
- **The Blueprint** is the category with slug `blueprint`. It lives at `/blueprint`, not `/category/blueprint`
  (that address returns 404). Each Blueprint story sets `project_type` to `restaurant` or `hotel`, which places it on
  the Restaurants or Hotels page. Paths and labels: `src/lib/content/paths.ts`.
- **Menu labels** are in `labels` and `buildMainMenu()` in `src/config/site.ts`.
- News, Business and Opinion were removed from the structure; their old addresses return 404.
- Desktop shows drop-downs (click, hover or keyboard: ↓ to open, ↑/↓ to move, Esc to close). Phones get a sideways
  row of direct links plus the full grouped menu in the ☰ drawer.

Inner pages (articles, sections, search…) share the same components and pick up the
variation's colours and typography automatically. Variation 2 code lives in
`src/components/variant-magazine/`; its styles are at the end of `src/app/globals.css`.

### Variation 2 hospitality features

| Route | Feature | How it works |
| --- | --- | --- |
| `/openings` | Hotel openings tracker | Filter by status and segment, search by hotel, group or location; pipeline totals |
| `/people` | People moves | Executive appointments, newest first; "Submit news" goes to Contact |
| `/suppliers` | Hotel suppliers guide | Search + category filters; "Contact" emails the supplier; "List your company" form (validates; online submission connects in Phase 2) |
| `/events` | Events & webinars | Upcoming/past split automatically by date; "Add to calendar" downloads an .ics file; "Register interest" emails the events team |
| `/magazine`, `/magazine/[issue]` | Magazine | Current issue with contents, archive of covers; contents link to stories available online |
| `/careers` | Careers board | Filter by department and contract, search; "Apply by email" pre-fills the subject |

Feature data lives in `src/lib/hospitality/data.ts` behind `src/lib/hospitality/service.ts`; matching
Supabase tables (with Row Level Security) are at the end of `supabase/schema.sql`, and
`supabase/seed-hospitality.sql` loads the hospitality sample stories. These routes return a real
404 in Variation 1.

Variation 2's ad spaces (`AdSlot`) show a labelled "Advertise with Project Passion" house ad
until an ad server is connected, and always reserve their exact size so real ads won't shift the layout.

## Environment

See `.env.example`. Nothing is required to run locally.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | **Required in production.** Canonical URLs, sitemap, Open Graph, JSON-LD. |
| `CONTENT_SOURCE` | `mock` (default) or `supabase` |
| `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase project (Phase 2) |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | GA4, e.g. `G-XXXXXXX`. Empty = no analytics script at all. |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Search Console verification token |

The Supabase **service-role key must never** be exposed to the browser.

---

## Project structure

```
src/
  app/                      Routes (App Router)
    page.tsx                Homepage
    articles/[slug]/        Article detail
    category/[slug]/        Section pages (+ /page/[n] pagination)
    blueprint/              The Blueprint (+ restaurants/ and hotels/)
    author/[slug]/          Author profiles
    latest/ trending/ search/ about/ contact/ newsletter/
    privacy-policy/ terms-and-conditions/ editorial-policy/
    sitemap.ts robots.ts feed.xml/ news-sitemap.xml/
    actions/newsletter.ts   Server action (demo mode until Supabase is connected)
  components/
    layout/                 Header, Navigation, MobileNavigation, TrendingBar, Footer…
    articles/               ArticleCard, FeaturedArticle, ArticleBody, TableOfContents…
    sections/               HeroSection, LatestStories, EditorsPicks, CategorySection…
    common/                 Logo, SearchDialog, Breadcrumbs, Pagination, SocialShare…
    forms/                  NewsletterForm, ContactForm
  config/site.ts            Brand, URLs, social links, navigation — edit here
  lib/
    content/                types, services, repository (mock | supabase), markdown parser
    supabase/               public / server / browser clients
    seo/                    metadata + JSON-LD builders
supabase/
  schema.sql                Tables, indexes, full-text search, RLS, storage bucket
  seed.sql                  Generated sample content
brand/source/               Original logo files (.ai, PNG)
scripts/                    Sample art generator, seed exporter
```

### How data flows

```
UI components ──► services (article-/category-/author-service.ts)
                      │   publication rules, joins, sorting, pagination
                      ▼
               content-store.ts  ("use cache", tag: "content")
                      ▼
               repository.ts ──► mock-repository.ts      (today)
                              └► supabase-repository.ts  (CONTENT_SOURCE=supabase)
```

UI code never imports mock data or Supabase directly. Swapping the source is an env change.

### Writing articles

Article bodies are Markdown (stored in `articles.content`), rendered by a small,
dependency-free parser into typed blocks — no raw HTML is ever injected:

```md
## Section heading            ### Sub-heading
Paragraph with **bold**, *italic* and [links](https://example.com).
- bullet / 1. numbered lists
> blockquote
![Alt text](/path/image.webp "Caption||Credit")
@[youtube](VIDEO_ID "Title||Credit")
::: pullquote                 ::: callout Optional title
Quote text                    Callout text
— Attribution                 :::
:::
```

Articles with three or more `##` headings get a table of contents automatically.

---

## Brand

- The supplied logo is used as-is (`public/brand/logo-black.png`, `logo-white.png`); originals are in `brand/source/`.
- Favicons and the default social image are generated from the supplied square logo.
- **Winzer Serif** (supplied with the brand files) is licensed for **personal use only**, so it is not used on the site. If you buy a commercial licence, add the `.woff2` files to `src/fonts/` and point the display font in `src/app/fonts.ts` at them.
- Microsoft Yi Baiti (also supplied) is a Microsoft system font whose licence does not allow web embedding, so it is not used either.
- Social profile URLs in `src/config/site.ts` are placeholders pointing at each platform's home page — replace before launch.

---

## SEO

- Unique title, description, canonical URL, Open Graph and X card on every route (Next.js Metadata API).
- JSON-LD: `NewsMediaOrganization`, `WebSite` + `SearchAction`, `NewsArticle` (news only) / `OpinionNewsArticle` / `Article`, `BreadcrumbList`, `ProfilePage` + `Person`.
- `sitemap.xml` (with images), `news-sitemap.xml` (news from the last 48 hours), `robots.txt`, RSS at `/feed.xml`.
- Unknown articles, sections, authors and pages return a **real HTTP 404**; drafts and scheduled posts are never reachable.
- Path-based pagination (`/latest/page/2`), not query strings. `/page/1` 308-redirects to the base URL.
- Search results are `noindex`. Vercel preview deployments are blocked in `robots.txt`.
- Editorial policy, author pages, bylines and publish/update dates support Google News transparency requirements. (Inclusion and rankings are never guaranteed.)

## Performance

- Every public page is prerendered to static HTML (Cache Components + `ensureStatic = "navigation"` on dynamic routes).
- `next/image` with AVIF/WebP, explicit dimensions (no layout shift), responsive `sizes`, and `preload` only for the LCP image.
- Self-hosted, preloaded fonts with metric-matched fallbacks.
- Client JavaScript only where interaction needs it: menus, search, share, forms, reading progress, table of contents.
- YouTube embeds load nothing until the reader presses play. GA4 loads after the page is interactive, and only when configured.

---

## Deployment (Vercel)

1. Push the repository to GitHub and import it in Vercel (framework preset: Next.js).
2. Set `NEXT_PUBLIC_SITE_URL` to your production domain. Add the other variables as needed.
3. Deploy. Add your custom domain and set it as primary.
4. In Google Search Console, verify the domain and submit `/sitemap.xml` and `/news-sitemap.xml`.

---

## Supabase integration roadmap

See [`docs/SUPABASE.md`](docs/SUPABASE.md) for the step-by-step plan. In short:

1. Create a Supabase project and run `supabase/schema.sql`, then `supabase/seed.sql`.
2. Set the Supabase env vars and `CONTENT_SOURCE=supabase`. The public site now reads from Postgres.
3. Newsletter sign-ups start saving automatically (the form leaves demo mode).
4. Build the admin dashboard (`/admin`) on Supabase Auth + the RLS roles already defined.
5. Call `revalidateTag("content")` after publishing, and schedule a job to revalidate when scheduled posts go live.
6. Swap client-side search for Postgres full-text search (`articles.search_vector` is already indexed).
