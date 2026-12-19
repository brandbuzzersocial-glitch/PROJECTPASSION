import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { buildMetadata } from "@/lib/seo/metadata";
import { labels, singleAuthor } from "@/config/site";

export const metadata: Metadata = buildMetadata({
  title: singleAuthor ? `${labels.newsletter}: the Project Passion newsletter` : "Newsletter",
  description: singleAuthor
    ? "Sign up for Mail Call, the free Project Passion newsletter: my favourite stories of the week, in your inbox every Friday."
    : "Sign up for the Project Passion weekly briefing: our editors' pick of the best stories, free in your inbox.",
  path: "/newsletter",
});

const benefits = singleAuthor
  ? [
      "My favourite stories of the week, hand-picked",
      "New interviews from The Blueprint first",
      "Sent once a week, every Friday — never more",
      "Free, and easy to unsubscribe from at any time",
    ]
  : [
      "Our editors' pick of the week's best stories",
      "Long reads worth saving for the weekend",
      "Sent once a week — never more",
      "Free, and easy to unsubscribe from at any time",
    ];

export default function NewsletterPage() {
  return (
    <div className="container-page">
      <div className="mx-auto max-w-3xl">
        <PageHeader
          title={singleAuthor ? labels.newsletter : "The weekly briefing"}
          kicker="Newsletter"
          description={
            singleAuthor
              ? "A short letter from me every Friday, with the stories I loved writing and reading this week."
              : "The best of Project Passion, chosen by our editors and delivered once a week."
          }
          breadcrumbs={[{ name: singleAuthor ? labels.newsletter : "Newsletter", href: "/newsletter" }]}
        />
        <ul className="mt-10 grid gap-3 sm:grid-cols-2">
          {benefits.map((b) => (
            <li key={b} className="flex gap-3 text-ink-soft">
              <Check className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
              {b}
            </li>
          ))}
        </ul>
        <div className="mt-10 rounded-xs border border-line bg-paper-warm p-6 sm:p-10">
          <NewsletterForm source="newsletter-page" />
        </div>
      </div>
    </div>
  );
}
