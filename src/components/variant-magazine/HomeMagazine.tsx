import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ArticleSummary, Category } from "@/lib/content/types";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { ArticleMeta } from "@/components/articles/ArticleMeta";
import { SectionHeading } from "@/components/common/SectionHeading";
import { AdSlot } from "./AdSlot";
import {
  getArticlesByCategory,
  getEditorsPicks,
  getFeaturedArticles,
  getLatestArticles,
  getMostRead,
  getTrendingArticles,
} from "@/lib/content/article-service";
import { getActiveCategories } from "@/lib/content/category-service";
import { articleTypeLabel, cn, formatDate } from "@/lib/utils";
import { AddToCalendar } from "@/components/hospitality/AddToCalendar";
import { getAppointments, getEvents, getFeaturedSuppliers, getIssues, getJobs, getOpenings } from "@/lib/hospitality/service";
import type { Appointment, HospitalityEvent, HotelOpening, JobListing, MagazineIssue, Supplier } from "@/lib/hospitality/types";
import { eventDateParts, formatEventWhen, statusStyle } from "@/lib/hospitality/ui";
import { siteConfig } from "@/config/site";
import { categoryPath } from "@/lib/content/paths";

/** Orange, uppercase label used for sidebar blocks ("Top picks", "Most read"). */
function BlockLabel({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="kicker mb-4 border-b-2 border-accent pb-2 text-[0.8125rem] text-accent">
      {children}
    </h2>
  );
}

function Lead({ article }: { article: ArticleSummary }) {
  const href = `/articles/${article.slug}`;
  return (
    <article className="group relative">
      <div className="overflow-hidden bg-paper-deep">
        <Image
          src={article.featured_image}
          alt=""
          width={article.featured_image_width}
          height={article.featured_image_height}
          preload
          fetchPriority="high"
          sizes="(min-width: 1280px) 640px, (min-width: 1024px) 50vw, 100vw"
          className="aspect-[3/2] h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
        />
      </div>
      <Link href={categoryPath(article.category)} className="kicker relative z-10 mt-4 inline-block text-accent hover:underline">
        {article.category.name}
      </Link>
      <h2 className="headline mt-2 text-[1.75rem] leading-[1.15] text-ink sm:text-[2.125rem]">
        <Link href={href} className="link-underline after:absolute after:inset-0 after:content-['']">
          {article.title}
        </Link>
      </h2>
      <p className="mt-3 font-serif text-[1.125rem] leading-relaxed text-ink-soft">{article.excerpt}</p>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <ArticleMeta article={article} className="relative z-10" />
        <span className="kicker inline-flex items-center gap-1.5 text-navy">
          Continue reading <ArrowRight className="size-3.5" aria-hidden="true" />
        </span>
      </div>
    </article>
  );
}

function TopPicks({ articles }: { articles: ArticleSummary[] }) {
  return (
    <section aria-labelledby="top-picks">
      <BlockLabel id="top-picks">Top picks</BlockLabel>
      <ol className="divide-y divide-line">
        {articles.map((a, i) => (
          <li key={a.id} className="flex gap-3 py-3 first:pt-0">
            <span aria-hidden="true" className="headline w-5 shrink-0 text-lg leading-tight text-accent">
              {i + 1}
            </span>
            <div className="min-w-0">
              <h3 className="font-serif text-[1.0625rem] leading-snug text-ink">
                <Link href={`/articles/${a.slug}`} className="hover:text-accent hover:underline underline-offset-2">
                  {a.title}
                </Link>
              </h3>
              <p className="mt-1 text-xs text-muted">{formatDate(a.published_at!, "short")}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function NewsletterStrip() {
  return (
    <div className="flex flex-col gap-4 border-l-4 border-accent bg-paper-warm px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
      <p className="font-serif text-[1.0625rem] text-ink-soft">
        Stay ahead in hospitality — get the latest hotel news delivered to your inbox.
      </p>
      <Link href="/newsletter" className="kicker shrink-0 rounded-xs bg-navy px-5 py-3 text-center text-white hover:bg-accent">
        Subscribe to newsletter
      </Link>
    </div>
  );
}

function MostReadList({ articles }: { articles: ArticleSummary[] }) {
  return (
    <section aria-labelledby="most-read-m">
      <BlockLabel id="most-read-m">Most read</BlockLabel>
      <ol className="space-y-4">
        {articles.map((a, i) => (
          <li key={a.id} className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-3">
            <Link href={`/articles/${a.slug}`} tabIndex={-1} aria-hidden="true" className="relative block overflow-hidden bg-paper-deep">
              <Image src={a.featured_image} alt="" width={160} height={100} sizes="72px" className="aspect-square h-full w-full object-cover" />
              <span className="absolute left-0 top-0 bg-navy px-1.5 text-xs font-bold text-white">{i + 1}</span>
            </Link>
            <h3 className="text-[0.9375rem] font-semibold leading-snug text-ink">
              <Link href={`/articles/${a.slug}`} className="hover:text-accent">
                {a.title}
              </Link>
            </h3>
          </li>
        ))}
      </ol>
    </section>
  );
}

function BriefingCard() {
  return (
    <div className="bg-navy p-6 text-white">
      <p className="kicker text-[#ffb08f]">The weekly briefing</p>
      <p className="headline mt-2 text-2xl leading-tight">The business of hospitality, delivered weekly.</p>
      <p className="mt-2 text-sm text-white/75">Our editors&apos; pick of the stories that matter, free.</p>
      <Link href="/newsletter" className="kicker mt-5 inline-flex rounded-xs bg-accent px-5 py-3 text-white hover:bg-accent-ink">
        Subscribe now
      </Link>
    </div>
  );
}

function CategoryRow({ category, articles }: { category: Category; articles: ArticleSummary[] }) {
  if (articles.length === 0) return null;
  const id = `m-section-${category.slug}`;
  return (
    <section aria-labelledby={id} className="container-page mt-14">
      <SectionHeading id={id} title={category.name} href={categoryPath(category)} />
      <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((a) => (
          <li key={a.id}>
            <ArticleCard article={a} showCategory={false} showExcerpt={false} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" />
          </li>
        ))}
      </ul>
    </section>
  );
}


function RowHeading({ id, title, href, linkLabel }: { id: string; title: string; href: string; linkLabel: string }) {
  return <SectionHeading id={id} title={title} href={href} linkLabel={linkLabel} />;
}

function OpeningsStrip({ openings }: { openings: HotelOpening[] }) {
  return (
    <section aria-labelledby="home-openings" className="container-page mt-14">
      <RowHeading id="home-openings" title="New openings & pipeline" href="/openings" linkLabel="Openings tracker" />
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {openings.map((o) => (
          <li key={o.id} className="flex flex-col border-t-4 border-navy bg-paper-warm p-5">
            <span className={cn("self-start rounded-full px-2.5 py-0.5 text-xs font-semibold", statusStyle[o.status])}>{o.status}</span>
            <h3 className="headline mt-3 text-lg leading-snug text-ink">
              {o.article_slug ? (
                <Link href={`/articles/${o.article_slug}`} className="hover:text-accent">{o.hotel_name}</Link>
              ) : (
                o.hotel_name
              )}
            </h3>
            <p className="text-sm text-muted">{o.group_name}</p>
            <dl className="mt-4 grid grid-cols-3 gap-2 border-t border-line pt-3 text-sm">
              <div><dt className="text-xs text-muted">Location</dt><dd className="font-medium">{o.location}</dd></div>
              <div><dt className="text-xs text-muted">Rooms</dt><dd className="font-medium">{o.rooms}</dd></div>
              <div><dt className="text-xs text-muted">Expected</dt><dd className="font-medium">{o.expected_opening}</dd></div>
            </dl>
          </li>
        ))}
      </ul>
    </section>
  );
}

function LatestIssue({ issue }: { issue: MagazineIssue }) {
  return (
    <section aria-labelledby="latest-issue" className="bg-paper-warm p-5">
      <BlockLabel id="latest-issue">The magazine</BlockLabel>
      <div className="grid grid-cols-[7rem_minmax(0,1fr)] gap-4">
        <Link href={`/magazine/${issue.slug}`} className="block shadow-md">
          <Image src={issue.cover_image} alt={`Cover of the ${issue.label} issue`} width={400} height={520} sizes="112px" className="h-auto w-full" />
        </Link>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">{issue.label}</p>
          <p className="headline mt-1 text-lg leading-snug text-navy">{issue.theme}</p>
          <Link href={`/magazine/${issue.slug}`} className="kicker mt-3 inline-flex items-center gap-1 text-[0.6875rem] text-accent hover:underline">
            Read the issue <ArrowRight className="size-3" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function PeopleMoves({ people }: { people: Appointment[] }) {
  return (
    <section aria-labelledby="people-moves">
      <BlockLabel id="people-moves">People on the move</BlockLabel>
      <ul className="space-y-4">
        {people.map((p) => (
          <li key={p.id} className="flex gap-3">
            <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-bold text-white">
              {p.person_name.split(" ").map((x) => x[0]).slice(0, 2).join("")}
            </span>
            <div className="min-w-0 text-sm">
              <p className="font-semibold text-ink">{p.person_name}</p>
              <p className="text-ink-soft">{p.new_role}, {p.company}</p>
            </div>
          </li>
        ))}
      </ul>
      <Link href="/people" className="kicker mt-4 inline-flex items-center gap-1 text-[0.6875rem] text-navy hover:text-accent">
        All appointments <ArrowRight className="size-3" aria-hidden="true" />
      </Link>
    </section>
  );
}

function EventsRow({ events }: { events: HospitalityEvent[] }) {
  if (!events.length) return null;
  return (
    <section aria-labelledby="home-events" className="container-page mt-14">
      <RowHeading id="home-events" title="Events & webinars" href="/events" linkLabel="All events" />
      <ul className="grid gap-6 md:grid-cols-3">
        {events.map((e) => {
          const { day, month } = eventDateParts(e.starts_at);
          return (
            <li key={e.id} className="flex flex-col border border-line p-5">
              <div className="flex items-center gap-4">
                <div className="flex w-14 flex-col items-center bg-navy py-2 text-white">
                  <span className="headline text-xl leading-none">{day}</span>
                  <span className="text-[0.625rem] font-bold tracking-wider">{month}</span>
                </div>
                <p className="kicker text-[0.6875rem] text-accent">{e.type} · {e.location === "Online" ? "Online" : "In person"}</p>
              </div>
              <h3 className="headline mt-4 text-lg leading-snug text-ink">
                <Link href={`/events#${e.slug}`} className="hover:text-accent">{e.title}</Link>
              </h3>
              <p className="mt-1 flex-1 text-sm text-muted">{formatEventWhen(e.starts_at, e.ends_at)}</p>
              <div className="mt-4">
                <AddToCalendar event={e} url={`${siteConfig.url}/events#${e.slug}`} />
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function SupplierSpotlight({ suppliers }: { suppliers: Supplier[] }) {
  return (
    <section aria-labelledby="home-suppliers">
      <RowHeading id="home-suppliers" title="Supplier spotlight" href="/suppliers" linkLabel="Suppliers guide" />
      <ul className="space-y-4">
        {suppliers.map((sp) => (
          <li key={sp.id} className="border-l-4 border-accent bg-paper-warm p-4">
            <p className="kicker text-[0.6875rem] text-accent">{sp.category}</p>
            <p className="headline mt-1 text-lg text-ink">{sp.name}</p>
            <p className="mt-1 text-sm text-ink-soft">{sp.summary}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function CareersList({ jobs }: { jobs: JobListing[] }) {
  return (
    <section aria-labelledby="home-careers">
      <RowHeading id="home-careers" title="Hospitality careers" href="/careers" linkLabel="All jobs" />
      <ul className="divide-y divide-line border-b border-line">
        {jobs.map((j) => (
          <li key={j.id} className="flex items-center justify-between gap-4 py-4">
            <div className="min-w-0">
              <p className="font-semibold text-ink">{j.title}</p>
              <p className="text-sm text-muted">{j.employer} · {j.location} · {j.contract}</p>
            </div>
            <Link href="/careers" className="shrink-0 text-sm font-semibold text-navy hover:text-accent">
              View<span className="sr-only"> {j.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Variation 2 homepage, in the style of a hospitality trade magazine. */
export async function HomeMagazine() {
  const [featured, trending, mostRead, categories, openings, people, eventsSplit, featuredSuppliers, issues, jobs] = await Promise.all([
    getFeaturedArticles(1),
    getTrendingArticles(6),
    getMostRead(4),
    getActiveCategories(),
    getOpenings(),
    getAppointments(4),
    getEvents(),
    getFeaturedSuppliers(3),
    getIssues(),
    getJobs(4),
  ]);
  const pipeline = openings.filter((o) => o.status !== "Opened").slice(0, 4);
  const lead = featured[0];
  const used = [lead?.id].filter(Boolean) as string[];
  const topPicks = trending.filter((a) => !used.includes(a.id)).slice(0, 5);
  used.push(...topPicks.map((a) => a.id));
  const latest = await getLatestArticles(6, used);
  used.push(...latest.map((a) => a.id));
  // Picks may repeat a "Latest" story — they are a curated list, not a feed.
  const picks = await getEditorsPicks(4, [lead?.id, ...topPicks.map((a) => a.id)].filter(Boolean) as string[]);
  const sections = await Promise.all(
    categories.map(async (category) => ({
      category,
      articles: (await getArticlesByCategory(category.slug)).filter((a) => a.id !== lead?.id).slice(0, 4),
    })),
  );

  return (
    <>
      <h1 className="sr-only">Project Passion: news, features and ideas</h1>

      <div className="container-page pt-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
          {/* Lead + top picks */}
          <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_14rem]">
            <div className="space-y-6">
              {lead && <Lead article={lead} />}
              <NewsletterStrip />
            </div>
            <TopPicks articles={topPicks} />
          </div>
          {/* Sidebar */}
          <aside className="space-y-8">
            <AdSlot size="mrec" />
            <BriefingCard />
          </aside>
        </div>
      </div>

      <OpeningsStrip openings={pipeline} />

      {/* Latest news + sidebar */}
      <section aria-labelledby="latest-news" className="container-page mt-14">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div>
            <SectionHeading id="latest-news" title="Latest news" href="/latest" />
            <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
              {latest.map((a) => (
                <li key={a.id}>
                  <ArticleCard article={a} sizes="(min-width: 1024px) 420px, (min-width: 640px) 45vw, 100vw" />
                </li>
              ))}
            </ul>
            <div className="mt-10 text-center">
              <Link href="/latest" className="kicker inline-flex rounded-xs bg-navy px-7 py-3.5 text-white hover:bg-accent">
                Read more stories
              </Link>
            </div>
          </div>
          <aside className="space-y-10">
            {issues[0] && <LatestIssue issue={issues[0]} />}
            <PeopleMoves people={people} />
            <MostReadList articles={mostRead} />
          </aside>
        </div>
      </section>

      <div className="container-page mt-14">
        <AdSlot size="billboard" />
      </div>

      {/* Editor's picks band */}
      {picks.length > 0 && (
        <section aria-labelledby="m-picks" className="mt-14 bg-paper-warm py-12">
          <div className="container-page">
            <SectionHeading id="m-picks" title="Editor's picks" />
            <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
              {picks.map((a) => (
                <li key={a.id}>
                  <article className="group relative h-full bg-paper p-5 shadow-[0_1px_0_rgb(11_42_94/0.06)]">
                    <p className="kicker text-accent">
                      {a.category.name}
                      {a.article_type !== "news" && <span className="text-muted"> / {articleTypeLabel[a.article_type]}</span>}
                    </p>
                    <h3 className="headline mt-2 text-lg leading-snug text-ink">
                      <Link href={`/articles/${a.slug}`} className="after:absolute after:inset-0 after:content-[''] group-hover:text-navy-soft">
                        {a.title}
                      </Link>
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm text-muted">{a.excerpt}</p>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <EventsRow events={eventsSplit.upcoming.slice(0, 3)} />

      <div className="container-page mt-14 grid gap-12 lg:grid-cols-2">
        <SupplierSpotlight suppliers={featuredSuppliers} />
        <CareersList jobs={jobs} />
      </div>

      {sections.map(({ category, articles }) => (
        <CategoryRow key={category.id} category={category} articles={articles} />
      ))}
    </>
  );
}
