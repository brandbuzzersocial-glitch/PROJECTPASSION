import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { getIssueBySlug, getIssues } from "@/lib/hospitality/service";
import { isHospitality } from "@/lib/hospitality/guard";
import { buildMetadata } from "@/lib/seo/metadata";
import { PLACEHOLDER_PARAM } from "@/lib/routing";

export const ensureStatic = "navigation";

export async function generateStaticParams() {
  if (!isHospitality) return [{ issue: PLACEHOLDER_PARAM }];
  const issues = await getIssues();
  return issues.map((i) => ({ issue: i.slug }));
}

async function resolve(params: PageProps<"/magazine/[issue]">["params"]) {
  if (!isHospitality) return null;
  const { issue } = await params;
  return getIssueBySlug(issue);
}

export async function generateMetadata({ params }: PageProps<"/magazine/[issue]">): Promise<Metadata> {
  const issue = await resolve(params);
  if (!issue) return { title: "Issue not found", robots: { index: false } };
  return buildMetadata({
    title: `${issue.theme} — ${issue.label}`,
    description: issue.editor_letter,
    path: `/magazine/${issue.slug}`,
    image: { url: issue.cover_image, width: 800, height: 1040, alt: `Cover of the ${issue.label} issue` },
  });
}

export default async function IssuePage({ params }: PageProps<"/magazine/[issue]">) {
  const issue = await resolve(params);
  if (!issue) notFound();
  const online = issue.contents.filter((c) => c.article_slug).length;
  return (
    <div className="container-page pt-8 sm:pt-12">
      <Breadcrumbs items={[{ name: "Magazine", href: "/magazine" }, { name: issue.label, href: `/magazine/${issue.slug}` }]} className="mb-8" />
      <div className="grid gap-10 md:grid-cols-[18rem_minmax(0,1fr)] lg:grid-cols-[24rem_minmax(0,1fr)]">
        <Image src={issue.cover_image} alt={`Cover of the ${issue.label} issue: ${issue.theme}`} width={800} height={1040} preload sizes="(min-width: 1024px) 384px, (min-width: 768px) 288px, 100vw" className="h-auto w-full self-start shadow-[0_20px_40px_-20px_rgb(11_42_94/0.5)]" />
        <div>
          <p className="kicker text-accent">{issue.label}</p>
          <h1 className="headline mt-2 text-4xl text-navy sm:text-5xl">{issue.theme}</h1>
          <h2 className="kicker mt-8 text-muted">From the editor</h2>
          <p className="mt-2 max-w-2xl font-serif text-xl leading-relaxed text-ink-soft">{issue.editor_letter}</p>
          <h2 className="kicker mt-10 border-b-2 border-accent pb-2 text-ink">Contents</h2>
          <ol className="divide-y divide-line">
            {issue.contents.map((c) => (
              <li key={c.title} className="grid grid-cols-[3rem_minmax(0,1fr)_auto] items-baseline gap-3 py-4">
                <span className="headline text-xl text-accent tabular-nums">{c.page}</span>
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted">{c.section}</p>
                  {c.article_slug ? (
                    <Link href={`/articles/${c.article_slug}`} className="font-serif text-xl text-ink hover:text-accent hover:underline">{c.title}</Link>
                  ) : (
                    <p className="font-serif text-xl text-ink">{c.title}</p>
                  )}
                </div>
                <span className="text-xs text-muted">{c.article_slug ? "Read online" : "Print edition"}</span>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-muted">{online} of {issue.contents.length} stories from this issue are available online.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/newsletter" className="kicker inline-flex rounded-xs bg-navy px-5 py-3 text-white hover:bg-accent">Subscribe</Link>
            <Link href="/magazine" className="kicker inline-flex rounded-xs border border-navy px-5 py-3 text-navy hover:bg-paper-warm">All issues</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
