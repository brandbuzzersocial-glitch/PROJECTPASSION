import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { LatestView } from "@/components/sections/LatestView";
import { getLatestPageCount } from "@/lib/content/article-service";
import { buildMetadata } from "@/lib/seo/metadata";
import { parsePageParam } from "@/lib/routing";

export const ensureStatic = "navigation";

export async function generateStaticParams() {
  const total = await getLatestPageCount();
  const params = Array.from({ length: Math.max(0, total - 1) }, (_, i) => ({ page: String(i + 2) }));
  return params.length > 0 ? params : [{ page: "2" }];
}

async function resolvePage(params: PageProps<"/latest/page/[page]">["params"]) {
  const { page: raw } = await params;
  if (raw === "1") permanentRedirect("/latest");
  const page = parsePageParam(raw);
  if (!page) return null;
  return page <= (await getLatestPageCount()) ? page : null;
}

export async function generateMetadata({ params }: PageProps<"/latest/page/[page]">): Promise<Metadata> {
  const page = await resolvePage(params);
  if (!page) return { title: "Page not found", robots: { index: false } };
  return buildMetadata({
    title: `Latest stories — Page ${page}`,
    description: `Page ${page} of the latest reporting, features, guides and opinion from Project Passion.`,
    path: `/latest/page/${page}`,
  });
}

export default async function LatestPaginatedPage({ params }: PageProps<"/latest/page/[page]">) {
  const page = await resolvePage(params);
  if (!page) notFound();
  return <LatestView page={page} />;
}
