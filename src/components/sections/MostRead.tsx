import Link from "next/link";
import type { ArticleSummary } from "@/lib/content/types";
import { cn } from "@/lib/utils";
import { categoryPath } from "@/lib/content/paths";

/** Numbered most-read list. Ranking uses view_count (sample values until analytics are connected). */
export function MostRead({ articles, className }: { articles: ArticleSummary[]; className?: string }) {
  return (
    <section aria-labelledby="most-read-heading" className={cn("border-t-2 border-line-strong pt-3", className)}>
      <h2 id="most-read-heading" className="headline text-2xl text-ink">
        Most read
      </h2>
      <ol className="mt-4">
        {articles.map((a, i) => (
          <li key={a.id} className="group flex gap-4 border-b border-line py-4 last:border-b-0">
            <span aria-hidden="true" className="w-8 shrink-0 font-serif text-4xl font-light leading-none text-accent tabular-nums">
              {i + 1}
            </span>
            <div className="min-w-0">
              <Link href={categoryPath(a.category)} className="kicker text-[0.6875rem] text-muted hover:text-ink">
                {a.category.name}
              </Link>
              <h3 className="headline mt-1 text-[1.0625rem] leading-snug text-ink">
                <Link href={`/articles/${a.slug}`} className="link-underline">
                  {a.title}
                </Link>
              </h3>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
