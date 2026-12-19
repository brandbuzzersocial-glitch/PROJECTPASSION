"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { ArticleSummary } from "@/lib/content/types";
import { articleTypeLabel, formatDate } from "@/lib/utils";
import { categoryPath } from "@/lib/content/paths";

const SLIDE_INTERVAL_MS = 4500;

export function HeroSection({ articles }: { articles: ArticleSummary[] }) {
  const slides = articles.slice(0, 5);
  const [active, setActive] = useState(0);

  const count = slides.length;

  const goTo = useCallback(
    (index: number) => {
      if (count === 0) return;
      setActive(((index % count) + count) % count);
    },
    [count],
  );

  const next = useCallback(() => goTo(active + 1), [active, goTo]);
  const prev = useCallback(() => goTo(active - 1), [active, goTo]);

  useEffect(() => {
    if (count <= 1) return;
    const prefersReduced =
      typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % count);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [count]);

  if (count === 0) return null;

  return (
    <section
      aria-label="Latest stories hero banner"
      aria-roledescription="carousel"
      className="relative w-full overflow-hidden bg-ink"
    >
      {/* Sliding track */}
      <div
        className="flex transition-transform duration-700 ease-out will-change-transform"
        style={{ transform: `translateX(-${active * 100}%)` }}
      >
        {slides.map((article, index) => {
          const href = `/articles/${article.slug}`;
          const isCurrent = index === active;
          return (
            <article
              key={article.id}
              aria-hidden={!isCurrent}
              className="group relative h-[460px] w-full shrink-0 sm:h-[540px] lg:h-[620px]"
            >
              <Image
                src={article.featured_image}
                alt={article.featured_image_alt || article.title}
                fill
                preload={index === 0}
                fetchPriority={index === 0 ? "high" : "auto"}
                sizes="100vw"
                className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.02]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/50 to-ink/20"
              />

              <div className="container-page relative z-10 flex h-full flex-col justify-between py-8 sm:py-12 lg:py-14">
                {/* Top metadata bar: slide number + category + date */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="kicker bg-accent px-2.5 py-1 text-paper">
                      {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                    </span>
                    <Link
                      href={categoryPath(article.category)}
                      tabIndex={isCurrent ? 0 : -1}
                      className="kicker bg-paper/15 px-2.5 py-1 text-paper backdrop-blur-xs transition-colors hover:bg-paper/25"
                    >
                      {article.category.name}
                    </Link>
                    {article.article_type !== "news" && (
                      <span className="kicker text-paper/80">{articleTypeLabel[article.article_type]}</span>
                    )}
                  </div>

                  {article.published_at && (
                    <time
                      dateTime={article.published_at}
                      className="kicker bg-ink/60 px-2.5 py-1 text-paper/90 backdrop-blur-xs"
                    >
                      {formatDate(article.published_at, "long")}
                    </time>
                  )}
                </div>

                {/* Bottom editorial copy */}
                <div className="max-w-3xl px-8 sm:px-10 lg:px-0">
                  <h2
                    className="headline text-[1.75rem] leading-[1.08] text-paper sm:text-[2.625rem] lg:text-[3.375rem]"
                    style={{ fontVariationSettings: '"opsz" 72' }}
                  >
                    <Link
                      href={href}
                      tabIndex={isCurrent ? 0 : -1}
                      className="link-underline after:absolute after:inset-0 after:content-['']"
                    >
                      {article.title}
                    </Link>
                  </h2>
                  <p className="mt-3 line-clamp-2 max-w-2xl font-serif text-[1rem] leading-relaxed text-paper/85 sm:text-[1.125rem]">
                    {article.excerpt}
                  </p>
                  <div className="relative z-10 mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.8125rem] text-paper/80">
                    <Link
                      href={`/author/${article.author.slug}`}
                      tabIndex={isCurrent ? 0 : -1}
                      className="font-medium text-paper hover:underline underline-offset-2"
                    >
                      {article.author.name}
                    </Link>
                    <span aria-hidden="true" className="text-paper/45">
                      ·
                    </span>
                    <span>{article.reading_time} min read</span>
                    <span className="inline-flex items-center gap-1.5 font-medium text-paper">
                      Read story <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Back & Forward controls */}
      {count > 1 && (
        <div className="pointer-events-none absolute inset-x-0 top-1/2 z-20 flex -translate-y-1/2 items-center justify-between px-3 sm:px-6">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous story"
            className="pointer-events-auto flex h-11 w-11 items-center justify-center border border-paper/30 bg-ink/60 text-paper backdrop-blur-xs transition-colors hover:bg-ink/85"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next story"
            className="pointer-events-auto flex h-11 w-11 items-center justify-center border border-paper/30 bg-ink/60 text-paper backdrop-blur-xs transition-colors hover:bg-ink/85"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}
