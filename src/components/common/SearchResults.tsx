"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search, SearchX } from "lucide-react";
import type { SearchDocument } from "@/lib/content/types";
import { searchDocuments } from "@/lib/content/search";
import { formatDate } from "@/lib/utils";
import { categoryPath } from "@/lib/content/paths";

interface SearchResultsProps {
  documents: SearchDocument[];
  suggestions: string[];
}

/** Reads ?q= from the URL so every search is shareable and works with back/forward. */
export function SearchResults({ documents, suggestions }: SearchResultsProps) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const query = (params.get("q") ?? "").slice(0, 200);
  const inputRef = useRef<HTMLInputElement>(null);
  const results = useMemo(() => searchDocuments(documents, query), [documents, query]);

  const submit = (q: string) => {
    const next = q.trim();
    router.replace(next ? `${pathname}?q=${encodeURIComponent(next)}` : pathname, { scroll: false });
  };

  return (
    <div>
      <form
        role="search"
        action="/search"
        method="get"
        onSubmit={(e) => {
          e.preventDefault();
          submit(inputRef.current?.value ?? "");
        }}
        className="mt-8"
      >
        <label htmlFor="search-page-input" className="sr-only">
          Search articles
        </label>
        <div className="flex items-center gap-3 border-b-2 border-ink pb-2">
          <Search className="size-6 shrink-0 text-muted" aria-hidden="true" />
          <input
            key={query}
            ref={inputRef}
            id="search-page-input"
            name="q"
            type="search"
            defaultValue={query}
            autoComplete="off"
            enterKeyHint="search"
            placeholder="Search by headline, topic or author"
            className="min-w-0 flex-1 bg-transparent font-serif text-2xl text-ink outline-none placeholder:text-subtle sm:text-3xl"
          />
          <button type="submit" className="kicker shrink-0 rounded-xs bg-ink px-5 py-3 text-paper hover:bg-accent">
            Search
          </button>
        </div>
      </form>

      <div aria-live="polite" className="mt-8">
        {!query ? (
          <div className="py-6">
            <p className="text-lg text-ink-soft">Search across headlines, summaries, full article text, sections and authors.</p>
            {suggestions.length > 0 && (
              <>
                <p className="kicker mb-3 mt-8 text-muted">Popular topics</p>
                <ul className="flex flex-wrap gap-2">
                  {suggestions.map((s) => (
                    <li key={s}>
                      <Link href={`/search?q=${encodeURIComponent(s)}`} className="inline-block rounded-full border border-line px-4 py-2 text-[0.95rem] hover:border-ink">
                        {s}
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        ) : results.length === 0 ? (
          <div className="flex flex-col items-center py-16 text-center">
            <SearchX className="size-10 text-subtle" aria-hidden="true" />
            <h2 className="headline mt-4 text-2xl text-ink">No results for “{query}”</h2>
            <p className="mt-2 max-w-md text-muted">Check the spelling, try fewer or more general words, or browse one of the topics below.</p>
            <ul className="mt-6 flex flex-wrap justify-center gap-2">
              {suggestions.map((s) => (
                <li key={s}>
                  <Link href={`/search?q=${encodeURIComponent(s)}`} className="inline-block rounded-full border border-line px-4 py-2 text-[0.95rem] hover:border-ink">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <>
            <p className="text-sm text-muted">
              {results.length} {results.length === 1 ? "result" : "results"} for <span className="font-semibold text-ink">“{query}”</span>
            </p>
            <ol className="mt-4 divide-y divide-line border-t border-line">
              {results.map((r) => (
                <li key={r.slug} className="group grid grid-cols-[minmax(0,1fr)_6rem] gap-5 py-6 sm:grid-cols-[minmax(0,1fr)_11rem]">
                  <div className="min-w-0">
                    <Link href={categoryPath({ slug: r.categorySlug })} className="kicker text-accent hover:underline">
                      {r.category}
                    </Link>
                    <h2 className="headline mt-1.5 text-xl leading-snug text-ink sm:text-2xl">
                      <Link href={`/articles/${r.slug}`} className="link-underline">
                        {r.title}
                      </Link>
                    </h2>
                    <p className="mt-2 line-clamp-2 text-[0.95rem] text-muted">{r.excerpt}</p>
                    <p className="mt-2 text-[0.8125rem] text-muted">
                      {r.author} · <time dateTime={r.publishedAt}>{formatDate(r.publishedAt, "short")}</time>
                    </p>
                  </div>
                  <Link href={`/articles/${r.slug}`} tabIndex={-1} aria-hidden="true" className="block overflow-hidden bg-paper-deep">
                    <Image src={r.image} alt="" width={352} height={220} sizes="(min-width: 640px) 176px, 96px" className="aspect-[16/10] h-auto w-full object-cover" />
                  </Link>
                </li>
              ))}
            </ol>
          </>
        )}
      </div>
    </div>
  );
}
