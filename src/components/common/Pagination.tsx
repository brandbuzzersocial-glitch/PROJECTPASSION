import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface PaginationProps {
  page: number;
  totalPages: number;
  /** Base path; page 1 is the base itself, later pages are `${basePath}/page/N`. */
  basePath: string;
  className?: string;
}

export function pageHref(basePath: string, page: number) {
  return page <= 1 ? basePath : `${basePath === "/" ? "" : basePath}/page/${page}`;
}

/** Crawlable, path-based pagination (no query strings), with rel prev/next on the links. */
export function Pagination({ page, totalPages, basePath, className }: PaginationProps) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  const linkBase =
    "inline-flex min-w-10 h-10 items-center justify-center gap-1.5 rounded-xs border px-3 text-sm font-medium transition-colors";

  return (
    <nav aria-label="Pagination" className={cn("mt-12 flex flex-wrap items-center justify-center gap-2", className)}>
      {page > 1 ? (
        <Link href={pageHref(basePath, page - 1)} rel="prev" className={cn(linkBase, "border-line hover:border-ink")}>
          <ArrowLeft className="size-4" aria-hidden="true" /> Previous
        </Link>
      ) : (
        <span className={cn(linkBase, "border-line text-subtle")} aria-disabled="true">
          <ArrowLeft className="size-4" aria-hidden="true" /> Previous
        </span>
      )}
      <ol className="flex items-center gap-2">
        {pages.map((p) => (
          <li key={p}>
            {p === page ? (
              <span aria-current="page" className={cn(linkBase, "border-ink bg-ink text-paper")}>
                <span className="sr-only">Page </span>
                {p}
              </span>
            ) : (
              <Link href={pageHref(basePath, p)} className={cn(linkBase, "border-line hover:border-ink")}>
                <span className="sr-only">Page </span>
                {p}
              </Link>
            )}
          </li>
        ))}
      </ol>
      {page < totalPages ? (
        <Link href={pageHref(basePath, page + 1)} rel="next" className={cn(linkBase, "border-line hover:border-ink")}>
          Next <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      ) : (
        <span className={cn(linkBase, "border-line text-subtle")} aria-disabled="true">
          Next <ArrowRight className="size-4" aria-hidden="true" />
        </span>
      )}
    </nav>
  );
}
