import Link from "next/link";
import type { ArticleSummary } from "@/lib/content/types";
import { ui } from "@/config/site";

/**
 * Trending strip. Scrolls slowly on wide screens, pauses on hover/focus, and is a
 * plain swipeable list when reduced motion is requested or on small screens.
 */
export function TrendingBar({ articles }: { articles: ArticleSummary[] }) {
  if (articles.length === 0) return null;

  const items = (hidden: boolean) =>
    articles.map((a) => (
      <li key={`${hidden ? "dup-" : ""}${a.id}`} className="flex shrink-0 items-center">
        <Link
          href={`/articles/${a.slug}`}
          tabIndex={hidden ? -1 : undefined}
          className="whitespace-nowrap px-5 text-[0.9375rem] text-ink-soft hover:text-ink hover:underline underline-offset-4"
        >
          {a.title}
        </Link>
        <span aria-hidden="true" className="size-1 rounded-full bg-accent" />
      </li>
    ));

  return (
    <section aria-labelledby="trending-strip-label" className="border-b border-line bg-paper">
      <div className="container-page flex items-center gap-4">
        <h2 id="trending-strip-label" className="kicker flex shrink-0 items-center gap-2 py-3 text-accent">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full rounded-full bg-accent opacity-60 motion-safe:animate-ping" />
            <span className="relative inline-flex size-2 rounded-full bg-accent" />
          </span>
          {ui.trending}
        </h2>
        <div className="group relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_2rem,black_calc(100%-3rem),transparent)]">
          <div className="scrollbar-none overflow-x-auto motion-safe:lg:overflow-visible">
            <ul className="flex w-max py-3 motion-safe:lg:animate-ticker motion-safe:lg:group-hover:[animation-play-state:paused] motion-safe:lg:group-focus-within:[animation-play-state:paused]">
              {items(false)}
              <li aria-hidden="true" className="hidden motion-safe:lg:contents">
                <ul className="contents">{items(true)}</ul>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
