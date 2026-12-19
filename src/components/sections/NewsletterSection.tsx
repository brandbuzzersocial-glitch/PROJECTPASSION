import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { cn } from "@/lib/utils";
import { labels, singleAuthor } from "@/config/site";

export function NewsletterSection({ className, source = "homepage" }: { className?: string; source?: string }) {
  return (
    <section id="newsletter" aria-labelledby="newsletter-heading" className={cn("scroll-mt-24 bg-ink text-paper", className)}>
      <div className="container-page grid gap-10 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-center lg:py-20">
        <div>
          <p className="kicker text-paper/60">{singleAuthor ? `${labels.newsletter} · Newsletter` : "Newsletter"}</p>
          <h2 id="newsletter-heading" className="headline mt-3 text-[2.25rem] leading-tight text-paper sm:text-5xl">
            The best of Project Passion, once a week.
          </h2>
          <p className="mt-4 max-w-md text-[1.0625rem] leading-relaxed text-paper/70">
            {singleAuthor
              ? "A short letter from me every Friday: the stories I loved this week, the long reads worth saving, and nothing you didn't ask for."
              : "A short, considered briefing from our editors: the stories that mattered, the long reads worth saving, and nothing you didn't ask for."}
          </p>
        </div>
        <NewsletterForm tone="dark" source={source} />
      </div>
    </section>
  );
}
