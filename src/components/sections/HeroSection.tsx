"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import type { ArticleSummary } from "@/lib/content/types";
import { articleTypeLabel, cn, formatDate } from "@/lib/utils";
import { categoryPath } from "@/lib/content/paths";

const SLIDE_INTERVAL_MS = 5500;

export function HeroSection({ articles }: { articles: ArticleSummary[] }) {
  const slides = articles.slice(0, 5);
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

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
    if (count <= 1 || isPaused) return;
    const prefersReduced =
      typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % count);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [count, isPaused]);

  if (count === 0) return null;

  return (
    <section
      aria-label="Latest stories hero banner"
      aria-roledescription="carousel"
      className="container-page pt-6 sm:pt-8"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      <div className="relative overflow-hidden border border-line bg-ink">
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
                className="group relative h-[440px] w-full shrink-0 sm:h-[500px] lg:h-[560px]"
              >
                <Image
                  src={article.featured_image}
                  alt={article.featured_image_alt || article.title}
                  fill
                  preload={index === 0}
                  fetchPriority={index === 0 ? "high" : "auto"}
                  sizes="(min-width: 1280px) 1216px, 100vw"
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.02]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/55 to-ink/20"
                />

                <div className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-10 lg:p-12">
                  {/* Top metadata bar: timeline position + date */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="kicker bg-accent px-2.5 py-1 text-paper">
                        Latest {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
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
                  <div className="max-w-3xl">
                    <h2
                      className="headline text-[1.75rem] leading-[1.08] text-paper sm:text-[2.5rem] lg:text-[3.125rem]"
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

        {/* Prev / Next / Pause controls */}
        {count > 1 && (
          <div className="pointer-events-none absolute inset-x-0 top-1/2 z-20 flex -translate-y-1/2 items-center justify-between px-3 sm:px-5">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous story"
              className="pointer-events-auto flex h-10 w-10 items-center justify-center border border-paper/25 bg-ink/60 text-paper backdrop-blur-xs transition-colors hover:bg-ink/85"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next story"
              className="pointer-events-auto flex h-10 w-10 items-center justify-center border border-paper/25 bg-ink/60 text-paper backdrop-blur-xs transition-colors hover:bg-ink/85"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Timeline / Date switcher strip */}
        {count > 1 && (
          <div className="relative z-20 border-t border-paper/15 bg-ink/95 text-paper">
            <div className="grid grid-cols-2 sm:grid-cols-5">
              {slides.map((article, index) => {
                const isCurrent = index === active;
                return (
                  <button
                    key={article.id}
                    type="button"
                    onClick={() => goTo(index)}
                    aria-current={isCurrent ? "true" : undefined}
                    className={cn(
                      "group relative flex flex-col items-start gap-1 border-r border-paper/10 px-4 py-3 text-left transition-colors last:border-r-0",
                      isCurrent ? "bg-paper/10 text-paper" : "text-paper/65 hover:bg-paper/5 hover:text-paper/90",
                      index >= 2 && "hidden sm:flex",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-0 top-0 h-0.5 transition-all duration-300",
                        isCurrent ? "bg-accent opacity-100" : "bg-transparent opacity-0",
                      )}
                    />
                    <span className="flex w-full items-center justify-between gap-2 text-[0.6875rem] uppercase tracking-[0.12em]">
                      <span className={isCurrent ? "font-semibold text-accent-soft" : "text-paper/55"}>
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {article.published_at && (
                        <time dateTime={article.published_at} className="truncate text-paper/60">
                          {formatDate(article.published_at, "short")}
                        </time>
                      )}
                    </span>
                    <span className="line-clamp-1 text-[0.8125rem] font-medium leading-snug">{article.title}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? "Resume slideshow" : "Pause slideshow"}
              title={isPaused ? "Resume slideshow" : "Pause slideshow"}
              className="absolute right-2 -top-11 flex h-8 w-8 items-center justify-center border border-paper/20 bg-ink/75 text-paper/85 backdrop-blur-xs transition-colors hover:bg-ink hover:text-paper sm:right-4"
            >
              {isPaused ? <Play className="h-3.5 w-3.5" aria-hidden="true" /> : <Pause className="h-3.5 w-3.5" aria-hidden="true" />}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
