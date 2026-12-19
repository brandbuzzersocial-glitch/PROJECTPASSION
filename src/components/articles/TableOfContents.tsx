"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { TocEntry } from "@/lib/content/markdown";
import { cn } from "@/lib/utils";

function useActiveHeading(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const elements = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => Boolean(el));
    if (elements.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-80px 0px -65% 0px" },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

function TocList({ entries, active }: { entries: TocEntry[]; active: string | null }) {
  return (
    <ol className="space-y-1 border-l border-line">
      {entries.map((e) => (
        <li key={e.id}>
          <a
            href={`#${e.id}`}
            aria-current={active === e.id ? "location" : undefined}
            className={cn(
              "-ml-px block border-l-2 py-1.5 text-[0.875rem] leading-snug transition-colors",
              e.level === 3 ? "pl-7" : "pl-4",
              active === e.id ? "border-accent font-medium text-ink" : "border-transparent text-muted hover:text-ink",
            )}
          >
            {e.text}
          </a>
        </li>
      ))}
    </ol>
  );
}

/** Desktop: sticky list with the current section highlighted. */
export function TableOfContents({ entries }: { entries: TocEntry[] }) {
  const active = useActiveHeading(entries.map((e) => e.id));
  return (
    <nav aria-labelledby="toc-heading" className="sticky top-24">
      <h2 id="toc-heading" className="kicker mb-4 text-ink">
        In this article
      </h2>
      <TocList entries={entries} active={active} />
    </nav>
  );
}

/** Mobile/tablet: collapsible disclosure (native <details> — keyboard and screen-reader friendly). */
export function TableOfContentsMobile({ entries }: { entries: TocEntry[] }) {
  return (
    <details className="group mb-8 rounded-xs border border-line bg-paper-warm lg:hidden">
      <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 [&::-webkit-details-marker]:hidden">
        <span className="kicker text-ink">In this article</span>
        <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden="true" />
      </summary>
      <nav aria-label="Table of contents" className="px-5 pb-5">
        <TocList entries={entries} active={null} />
      </nav>
    </details>
  );
}
