import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { ArticleGrid } from "@/components/articles/ArticleGrid";
import { SectionHeading } from "@/components/common/SectionHeading";
import { JsonLd } from "@/components/common/JsonLd";
import { getAuthorBySlug, getAuthors } from "@/lib/content/author-service";
import { getArticlesByAuthor } from "@/lib/content/article-service";
import { authorMetadata } from "@/lib/seo/metadata";
import { personSchema } from "@/lib/seo/structured-data";
import { PLACEHOLDER_PARAM } from "@/lib/routing";

export const ensureStatic = "navigation";

export async function generateStaticParams() {
  const authors = await getAuthors();
  return authors.length > 0 ? authors.map((a) => ({ slug: a.slug })) : [{ slug: PLACEHOLDER_PARAM }];
}

export async function generateMetadata({ params }: PageProps<"/author/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const author = await getAuthorBySlug(slug);
  return author ? authorMetadata(author) : { title: "Author not found", robots: { index: false } };
}

export default async function AuthorPage({ params }: PageProps<"/author/[slug]">) {
  const { slug } = await params;
  const author = await getAuthorBySlug(slug);
  if (!author) notFound();
  const articles = await getArticlesByAuthor(author.slug);

  return (
    <div className="container-page">
      <JsonLd data={personSchema(author)} />
      <header className="border-b border-line pb-10 pt-8 sm:pt-12">
        <Breadcrumbs items={[{ name: author.name, href: `/author/${author.slug}` }]} className="mb-8" />
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
          {author.profile_image && (
            <Image src={author.profile_image} alt={`Portrait placeholder for ${author.name}`} width={140} height={140} preload className="size-28 rounded-full bg-paper-deep object-cover sm:size-36" />
          )}
          <div>
            <p className="kicker text-accent">{author.designation}</p>
            <h1 className="headline mt-2 text-5xl text-ink sm:text-6xl">{author.name}</h1>
            <p className="mt-4 max-w-2xl font-serif text-[1.1875rem] leading-relaxed text-ink-soft">{author.biography}</p>
          </div>
        </div>
      </header>
      <section aria-labelledby="author-articles" className="mt-12">
        <SectionHeading id="author-articles" title={`Stories by ${author.name}`} description={`${articles.length} ${articles.length === 1 ? "story" : "stories"}`} />
        <ArticleGrid articles={articles} priorityCount={0} emptyMessage={`${author.name} hasn't published any stories yet.`} />
      </section>
    </div>
  );
}
