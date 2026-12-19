import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { getLatestArticles } from "@/lib/content/article-service";
import { ArticleCard } from "@/components/articles/ArticleCard";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default async function NotFound() {
  const latest = await getLatestArticles(3);
  return (
    <div className="container-page py-16 sm:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <p className="kicker text-accent">Error 404</p>
        <h1 className="headline mt-4 text-5xl text-ink sm:text-6xl">We couldn&apos;t find that page</h1>
        <p className="mx-auto mt-5 max-w-lg font-serif text-xl leading-relaxed text-ink-soft">
          The link may be broken, or the story may have moved. Try searching, or start from our latest stories.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="kicker inline-flex items-center gap-2 rounded-xs bg-ink px-5 py-3.5 text-paper hover:bg-accent">
            Go to the homepage
          </Link>
          <Link href="/search" className="kicker inline-flex items-center gap-2 rounded-xs border border-ink px-5 py-3.5 text-ink hover:bg-paper-deep">
            <Search className="size-4" aria-hidden="true" /> Search
          </Link>
        </div>
      </div>
      {latest.length > 0 && (
        <section aria-labelledby="notfound-latest" className="mt-20">
          <div className="mb-6 flex items-baseline justify-between border-t-2 border-ink pt-3">
            <h2 id="notfound-latest" className="headline text-2xl">
              Latest stories
            </h2>
            <Link href="/latest" className="kicker inline-flex items-center gap-1.5 hover:text-accent">
              View all <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
          <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {latest.map((a) => (
              <li key={a.id}>
                <ArticleCard article={a} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
