import Link from "next/link";
import { Mail } from "lucide-react";
import { TodayDate } from "@/components/common/TodayDate";
import { SocialLinks } from "@/components/common/SocialLinks";
import { labels, siteConfig } from "@/config/site";

export function UtilityBar({ topics }: { topics: string[] }) {
  return (
    <div className="border-b border-line bg-paper-warm text-[0.8125rem] text-ink-soft">
      <div className="container-page flex h-10 items-center justify-between gap-4">
        <p className="flex min-w-0 items-center gap-3">
          <TodayDate className="hidden whitespace-nowrap sm:inline" />
          {siteConfig.edition && (
            <>
              <span aria-hidden="true" className="hidden text-subtle sm:inline">
                |
              </span>
              <span className="kicker whitespace-nowrap text-[0.6875rem] text-muted">{siteConfig.edition}</span>
            </>
          )}
        </p>

        {topics.length > 0 && (
          <nav aria-label="Trending topics" className="hidden min-w-0 lg:block">
            <ul className="flex items-center gap-4">
              <li className="kicker text-[0.6875rem] text-accent">{labels.trending}</li>
              {topics.map((t) => (
                <li key={t}>
                  <Link href={`/search?q=${encodeURIComponent(t)}`} className="whitespace-nowrap hover:text-ink hover:underline">
                    {t}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <div className="flex items-center gap-2">
          <SocialLinks className="hidden md:flex" />
          <Link href="/newsletter" className="inline-flex items-center gap-1.5 whitespace-nowrap font-medium hover:text-ink">
            <Mail className="size-3.5" aria-hidden="true" />
            Newsletter
          </Link>
        </div>
      </div>
    </div>
  );
}
