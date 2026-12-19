import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { getIssues } from "@/lib/hospitality/service";
import { requireHospitality } from "@/lib/hospitality/guard";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Project Passion Magazine",
  description: "The Project Passion hospitality magazine: the current issue and the archive of past editions.",
  path: "/magazine",
});

export default async function MagazinePage() {
  requireHospitality();
  const [current, ...archive] = await getIssues();
  return (
    <div className="container-page">
      <PageHeader
        title="The Magazine"
        kicker="Print & digital"
        description="Each month, one theme explored in depth for hospitality professionals."
        breadcrumbs={[{ name: "Magazine", href: "/magazine" }]}
      />
      {current && (
        <section aria-labelledby="current-issue" className="mt-10 grid gap-10 md:grid-cols-[18rem_minmax(0,1fr)] lg:grid-cols-[22rem_minmax(0,1fr)]">
          <Link href={`/magazine/${current.slug}`} className="block self-start shadow-[0_20px_40px_-20px_rgb(11_42_94/0.5)]">
            <Image src={current.cover_image} alt={`Cover of the ${current.label} issue: ${current.theme}`} width={800} height={1040} preload sizes="(min-width: 1024px) 352px, (min-width: 768px) 288px, 100vw" className="h-auto w-full" />
          </Link>
          <div>
            <p className="kicker text-accent">Current issue · {current.label}</p>
            <h2 id="current-issue" className="headline mt-2 text-4xl text-navy">{current.theme}</h2>
            <p className="mt-4 max-w-xl font-serif text-lg leading-relaxed text-ink-soft">{current.editor_letter}</p>
            <h3 className="kicker mt-8 border-b-2 border-accent pb-2 text-ink">In this issue</h3>
            <ol className="divide-y divide-line">
              {current.contents.map((c) => (
                <li key={c.title} className="flex items-baseline gap-4 py-3">
                  <span className="headline w-8 shrink-0 text-accent tabular-nums">{c.page}</span>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted">{c.section}</p>
                    {c.article_slug ? (
                      <Link href={`/articles/${c.article_slug}`} className="font-serif text-lg text-ink hover:text-accent hover:underline">{c.title}</Link>
                    ) : (
                      <p className="font-serif text-lg text-ink">{c.title}</p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={`/magazine/${current.slug}`} className="kicker inline-flex items-center gap-2 rounded-xs bg-navy px-5 py-3 text-white hover:bg-accent">
                View the issue <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link href="/newsletter" className="kicker inline-flex rounded-xs border border-navy px-5 py-3 text-navy hover:bg-paper-warm">
                Subscribe
              </Link>
            </div>
          </div>
        </section>
      )}

      <section aria-labelledby="archive" className="mt-16">
        <div className="section-heading mb-6 border-t-2 border-line-strong pt-3">
          <h2 id="archive" className="section-heading-title headline text-2xl">Past issues</h2>
        </div>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
          {archive.map((i) => (
            <li key={i.id}>
              <Link href={`/magazine/${i.slug}`} className="group block">
                <Image src={i.cover_image} alt={`Cover of the ${i.label} issue: ${i.theme}`} width={800} height={1040} sizes="(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 45vw" className="h-auto w-full shadow-sm transition-transform group-hover:-translate-y-1" />
                <p className="kicker mt-3 text-[0.6875rem] text-accent">{i.label}</p>
                <p className="headline text-base text-ink group-hover:text-navy">{i.theme}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <p className="mt-10 text-sm text-muted">Sample issues: covers and contents are placeholders for demonstration.</p>
    </div>
  );
}
